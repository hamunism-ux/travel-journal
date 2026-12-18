// 測 doGet 介面來源：GitHub 與雲端硬碟取版本號較新的；都沒有才用專案裡的（用假的 Apps Script 物件）
const fs = require('fs'), vm = require('vm'), path = require('path');
const props = {}, cache = {}; const page = (tag, v) => `<html>APP_VERSION = '${v}'; /*${tag}*/</html>`;
let gh = { code: 200, body: page('gh', '2026-12-18 #38') }, drive = page('drive', '2026-12-12 #37'), ghCalls = 0;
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
const clear = () => { for (const k in cache) delete cache[k]; };
ok(get().includes('/*gh*/'), 'GitHub #38 newer than Drive #37 → GitHub');
ok(get().includes('/*gh*/') && ghCalls === 1, 'second open served from cache (no refetch)');
drive = page('drive', '2026-12-20 #39'); ok(get().includes('/*drive*/'), 'user uploads newer Index.html to Drive (#39) → Drive wins (old habit still works)');
drive = page('drive', '2026-12-18 #38'); ok(get().includes('/*gh*/'), 'same version → GitHub');
clear(); gh = { code: 200, body: "<html>APP_VERSION = '2026-12-30 #40' (cut" }; ok(get().includes('/*drive*/'), 'truncated GitHub file ignored → Drive');
clear(); gh = { code: 404, body: 'nf' }; ok(get().includes('/*drive*/'), 'GitHub 404 → Drive');
drive = null; ok(get() === 'PROJECT', 'nothing else → project file');
clear(); gh = { code: 200, body: page('gh', '2026-12-18 #38') }; drive = page('drive', '2026-12-20 #39');
ok(get({ src: 'github' }).includes('/*gh*/'), '?src=github');
ok(get({ src: 'drive' }).includes('/*drive*/'), '?src=drive');
ok(get({ src: 'project' }) === 'PROJECT', '?src=project');
drive = page('drive', '2026-12-01 #30'); props.INDEX_SOURCE = 'drive'; ok(get().includes('/*drive*/'), 'INDEX_SOURCE=drive disables GitHub');
console.log(fails ? fails + ' FAILED' : 'ALL PASSED');
