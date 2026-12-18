// 測 doGet 介面來源順序：GitHub → 雲端硬碟 → 專案（用假的 Apps Script 物件）
const fs = require('fs'), vm = require('vm'), path = require('path');
const props = {}, cache = {}; let gh = { code: 200, body: '<html>APP_VERSION = "gh"</html>' }, drive = '<html>APP_VERSION = "drive"</html>', ghCalls = 0;
const out = c => { const o = { c, setTitle: () => o, addMetaTag: () => o, setXFrameOptionsMode: () => o }; return o; };
const ctx = {
  console, JSON, Math, String, Number, Array, Object, Date, RegExp, Error, Buffer,
  PropertiesService: { getScriptProperties: () => ({ getProperty: k => props[k] || null }) },
  CacheService: { getScriptCache: () => ({ get: k => cache[k] || null, getAll: ks => { const o = {}; ks.forEach(k => { if (k in cache) o[k] = cache[k]; }); return o; }, putAll: o => Object.assign(cache, o) }) },
  UrlFetchApp: { fetch: () => { ghCalls++; return { getResponseCode: () => gh.code, getContentText: () => gh.body }; } },
  Utilities: { base64EncodeWebSafe: s => Buffer.from(String(s)).toString('base64').replace(/\+/g, '-').replace(/\//g, '_') },
  HtmlService: { createHtmlOutput: c => out(c), createHtmlOutputFromFile: n => out('PROJECT'), XFrameOptionsMode: {} },
};
vm.createContext(ctx);
vm.runInContext(fs.readFileSync(path.join(__dirname, '../apps-script/Code.gs'), 'utf8'), ctx);
Object.assign(ctx, { isOwner_: () => true, syncToken_: () => 't', indexFromDrive_: () => drive });
let fails = 0; const ok = (c, m) => { console.log((c ? '  ok   ' : '  FAIL ') + m); if (!c) fails++; };
const get = (q) => vm.runInContext('doGet(' + JSON.stringify({ parameter: q || {} }) + ').c', ctx);
ok(get().includes('"gh"'), 'GitHub first');
ok(get().includes('"gh"') && ghCalls === 1, 'second open served from cache (no refetch)');
for (const k in cache) delete cache[k];
gh = { code: 200, body: '<html>APP_VERSION = "gh" (cut' }; ok(get().includes('"drive"'), 'truncated GitHub file → Drive');
for (const k in cache) delete cache[k];
gh = { code: 404, body: 'nf' }; ok(get().includes('"drive"'), 'GitHub 404 → Drive');
drive = null; ok(get() === 'PROJECT', 'nothing else → project file');
gh = { code: 200, body: '<html>APP_VERSION = "gh"</html>' }; drive = '<html>APP_VERSION = "drive"</html>';
ok(get({ src: 'drive' }).includes('"drive"'), '?src=drive');
ok(get({ src: 'project' }) === 'PROJECT', '?src=project');
props.INDEX_SOURCE = 'drive'; ok(get().includes('"drive"'), 'INDEX_SOURCE=drive disables GitHub');
console.log(fails ? fails + ' FAILED' : 'ALL PASSED');
