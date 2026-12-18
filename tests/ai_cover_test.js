// node tests/ai_cover_test.js — no network, credentials or real trips.
const fs = require('fs');
const gs = fs.readFileSync('apps-script/Code.gs', 'utf8');
const html = fs.readFileSync('apps-script/Index.html', 'utf8');
const scripts = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)];
for (const m of scripts) new Function(m[1]);
let checks = 0;
function check(ok, label) {
  if (!ok) throw new Error(label);
  checks++;
}
async function test() {
  const homes = new Function('PropertiesService', gs + '\nreturn homeMarkers_;')({
    getScriptProperties: () => ({ getProperty: () => '[]' })
  });
  check(homes().length === 0, 'no default home markers');
  const requests = [];
  let mode = '', access = true;
  const mockProps = { getScriptProperties: () => ({
    getProperty: name => name === 'OPENAI_API_KEY' ? access : null
  }) };
  const mockFetch = { fetch(url, options) {
    const payload = JSON.parse(options.payload);
    requests.push({ url, payload });
    const search = url.endsWith('/responses');
    const response = search ? { status: 'completed', output: [
      { type: 'web_search_call', status: mode === 'missing' ? 'failed' : 'completed', action: { type: 'search' } },
      { type: 'message', content: [{ type: 'output_text', text: '琉璃港的藍色燈塔' }] }
    ] } : { data: [{ b64_json: mode === 'invalid' ? 'bad' : '/9j/AA==' }] };
    return {
      getResponseCode: () => mode === 'denied' ? 403 : mode === 'limit' ? 429 : 200,
      getContentText: () => JSON.stringify(response)
    };
  }};
  const backend = new Function('PropertiesService', 'UrlFetchApp', gs +
    '\nfindById_ = (_, id) => id === "fiction"; return remoteApi_().apiTripCoverPreview;')(mockProps, mockFetch);
  const run = () => backend('fiction', '琉璃港');
  check(run().data === '/9j/AA==', 'JPEG preview');
  const [web, image] = requests;
  check(web.url === 'https://api.openai.com/v1/responses' && web.payload.tools[0].type === 'web_search' &&
    web.payload.tool_choice === 'required' && web.payload.store === false, 'mandatory search');
  check(image.url.endsWith('/images/generations') && image.payload.n === 1 &&
    image.payload.prompt.includes('藍色燈塔') && image.payload.output_format === 'jpeg', 'grounded image');
  function fails(fn, count) {
    requests.length = 0;
    let failed = false;
    try { fn(); } catch (_) { failed = true; }
    check(failed && requests.length === count, 'reject ' + mode);
  }
  fails(() => backend('unknown', '測試'), 0);
  fails(() => backend('fiction', ' '), 0);
  fails(() => backend('fiction', 'x'.repeat(601)), 0);
  access = false; fails(run, 0); access = true;
  for (mode of ['missing', 'denied', 'limit', 'invalid']) fails(run, mode === 'invalid' ? 2 : 1);
  mode = '';

  const nodes = {};
  for (const [, name] of html.matchAll(/data-cv="(\w+)"/g)) {
    nodes[name] = { hidden: true, removeAttribute() {}, decode: async () => {} };
  }
  const $ = sel => sel === '#sSave' ? null : nodes[sel.slice(9, -1)];
  const S = { b: { trip: { id: 'fiction', notes: 'PRIVATE' }, days: [{ title: '海風步道' }],
    items: [{ type: '樂', title: '帆船' }, { type: '住', title: 'PRIVATE' },
      { type: '食', status: 'skip', title: 'PRIVATE' }] }, trips: [{ id: 'fiction' }] };
  let writes = 0, previews = 0;
  async function call(fn, id, arg) {
    if (fn === 'apiTripCoverPreview') { previews++; return backend(id, arg); }
    if (fn !== 'apiSetTripCover' || id !== 'fiction' || arg.data !== '/9j/AA==') throw new Error('bad save');
    writes++;
    return { cover: { custom: true, file_id: 'fake' }, cover_file_id: 'fake' };
  }
  const ui = html.slice(html.indexOf('function coverSummary('), html.indexOf('function coverBoxHtml('));
  const noop = () => {};
  const [bind, summary] = new Function('$','S','call','fv','extraValue','EMOJI_OPTS','Cache',
    'touchCache','render','showCoverPreview','toast', ui + '\nreturn [bindCoverAI,coverSummary]')(
    $, S, call, (f,k) => f[k] || '', () => '', [['X','雲島']], { set: noop }, noop, noop, noop, noop);
  check(summary({ name: '星沙城' }, [], { items: [], days: [] }) === '星沙城', 'new trip');
  bind({ isConnected: true }, { name: '航海節', emoji: 'X', start_date: '2031-04-02' }, [{ name: '琉璃港' }], 'fiction');
  nodes.ai.onclick();
  const value = nodes.summary.value;
  check(['雲島','航海節','琉璃港','帆船','海風步道','4月'].every(v => value.includes(v)) && !value.includes('PRIVATE'), 'selected fields');
  requests.length = 0;
  nodes.summary.value = '只送這段';
  await Promise.all([nodes.generate.onclick(), nodes.generate.onclick()]);
  check(previews === 1 && requests[0].payload.input === '只送這段' && !nodes.apply.hidden && !writes, 'review and preview');
  nodes.cancel.onclick(); await nodes.apply.onclick();
  check(!writes && nodes.preview.hidden, 'discard');
  nodes.ai.onclick();
  const pending = nodes.generate.onclick(); nodes.cancel.onclick(); await pending;
  check(nodes.apply.hidden && !writes, 'late result');
  nodes.ai.onclick(); await nodes.generate.onclick();
  S.b.trip.id = 'other'; await nodes.apply.onclick();
  check(!writes, 'wrong trip');
  S.b.trip.id = 'fiction';
  await Promise.all([nodes.apply.onclick(), nodes.apply.onclick()]);
  check(writes === 1 && S.b.trip.cover.custom && S.trips[0].cover.file_id === 'fake', 'explicit save once');
  check(nodes.up && nodes.reset && html.includes('bindCoverAI(cbox, form, legs, t.id)'), 'original controls and mounting');
  console.log(checks + ' checks passed');
}
test().catch(e => { console.error(e); process.exitCode = 1; });
