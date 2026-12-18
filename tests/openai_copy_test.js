// 用假的 UrlFetchApp 測 apiPosterCopy 的 OpenAI 路徑（不需要真的金鑰）
const fs = require('fs'), vm = require('vm');
const props = { OPENAI_API_KEY: 'sk-test' }; let sent = [], mode = 'ok';
const ctx = {
  console, JSON, Math, String, Number, Array, Object, Date, RegExp, Error,
  PropertiesService: { getScriptProperties: () => ({ getProperty: k => props[k] || null, setProperty: (k, v) => props[k] = v, deleteProperty: k => delete props[k] }) },
  UrlFetchApp: { fetch: (url, o) => {
    const p = JSON.parse(o.payload); sent.push({ url, auth: o.headers.Authorization, p });
    const copy = { headline: '從"九份"到海邊', story: '短短幾天。', highlights: [{ id: 'h1', text: '看夕陽' }] };
    let body, code = 200;
    if (mode === 'reasoning400' && p.reasoning) { code = 400; body = { error: { message: "Unsupported parameter: 'reasoning'" } }; }
    else if (mode === 'refusal') body = { status: 'completed', output: [{ type: 'message', content: [{ type: 'refusal', refusal: 'no' }] }] };
    else if (mode === 'cut') body = { status: 'incomplete', incomplete_details: { reason: 'max_output_tokens' }, output: [{ type: 'message', content: [{ type: 'output_text', text: '{"headline":"x' }] }] };
    else if (mode === '401') { code = 401; body = { error: { message: 'bad key' } }; }
    else body = { status: 'completed', output: [{ type: 'reasoning', summary: [] }, { type: 'message', content: [{ type: 'output_text', text: JSON.stringify(copy) }] }] };
    return { getResponseCode: () => code, getContentText: () => JSON.stringify(body) };
  } },
};
vm.createContext(ctx);
vm.runInContext(fs.readFileSync(require('path').join(__dirname, '../apps-script/Code.gs'), 'utf8'), ctx);
let saved = null;
Object.assign(ctx, {
  tripBundle_: () => ({ trip: { name: 'Taiwan', start_date: '2027-01-31', end_date: '2027-02-10' }, legs: [{ name: 'Taipei' }], days: [], items: [{ date: '2027-02-01', type: '樂', title: '九份' }] }),
  nightsBetween_: () => 10, withLock_: f => f(), upsert_: (t, o) => { saved = o; return o; }, nowIso_: () => 'now',
});
let fails = 0; const ok = (c, m) => { console.log((c ? '  ok   ' : '  FAIL ') + m); if (!c) fails++; };
const run = () => vm.runInContext("apiPosterCopy('tw', '文青', [{id:'h1',date:'2027-02-01',type:'樂',title:'九份'}])", ctx);
const r = run(); const q = sent[0];
ok(q.url === 'https://api.openai.com/v1/responses' && q.auth === 'Bearer sk-test', 'POST to /v1/responses with Bearer key');
ok(q.p.model === 'gpt-6-luna' && q.p.reasoning.effort === 'low', 'default model gpt-6-luna, low reasoning');
ok(q.p.text.format.type === 'json_schema' && q.p.text.format.strict === true && q.p.text.format.schema.additionalProperties === false
   && q.p.text.format.schema.properties.highlights.items.additionalProperties === false, 'strict json_schema with additionalProperties:false everywhere');
ok(r.headline === '從"九份"到海邊' && r.highlights[0].text === '看夕陽' && saved.poster_copy === r, 'parsed output_text (skipping reasoning item) and saved');
ok(!JSON.stringify(q.p).includes('預算') || /不要提到任何金額/.test(JSON.stringify(q.p)), 'no budget data sent (only the instruction not to mention money)');
props.OPENAI_MODEL = 'my-model'; mode = 'reasoning400'; sent = [];
run(); ok(sent.length === 2 && !sent[1].p.reasoning && sent[1].p.model === 'my-model', 'OPENAI_MODEL respected; retries without reasoning on 400');
delete props.OPENAI_MODEL;
for (const [m, re] of [['refusal', /不願意/], ['cut', /截斷/], ['401', /金鑰無效/]]) { mode = m; let e = ''; try { run(); } catch (x) { e = x.message; } ok(re.test(e), m + ' → ' + e); }
delete props.OPENAI_API_KEY; mode = 'ok'; let e = ''; try { run(); } catch (x) { e = x.message; } ok(/還沒設定 OpenAI/.test(e), 'no key → setup message');
console.log(fails ? fails + ' FAILED' : 'ALL PASSED');
