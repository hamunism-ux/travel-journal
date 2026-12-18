#!/usr/bin/env python3
"""在瀏覽器裡看首頁效果，不用連 Google：用假的後端（google.script.run）和 covers/images 裡的封面。

用法：python3 tools/make_harness.py   → 產生 tests/harness/index.html，用瀏覽器打開即可
可在網址前的 JS 設 window.__variants = {taiwan:['cover_taiwan_2']} 模擬變化版封面；window.__trips 換成自己的旅行清單。
需要 Pillow（pip install pillow）。
"""
import base64, io, json, pathlib
from PIL import Image
ROOT = pathlib.Path(__file__).resolve().parent.parent
OUT = ROOT / 'tests' / 'harness'; OUT.mkdir(parents=True, exist_ok=True)
imgs = {}
for p in sorted((ROOT / 'covers' / 'images').glob('cover_*.jpg')):
    im = Image.open(p).convert('RGB'); im.thumbnail((800, 800))
    b = io.BytesIO(); im.save(b, 'JPEG', quality=82)
    imgs[p.stem] = 'data:image/jpeg;base64,' + base64.b64encode(b.getvalue()).decode()
(OUT / 'imgs.js').write_text('window.__IMGS=' + json.dumps(imgs) + ';')
STUB = '<script src="imgs.js"></script><script>\nwindow.__variants = window.__variants || {};\nconst IDS = {"✈️":"travel","🇹🇼":"taiwan","🇯🇵":"japan","🇰🇷":"korea","🇨🇳":"china","🇮🇹":"italy","🇺🇸":"usa","🍣":"food","🏛️":"heritage","🇪🇺":"europe","🌲":"nationalpark","🚗":"roadtrip","🗽":"newyork","🌉":"sanfrancisco","🗻":"fuji","🗼":"tokyo","⛩️":"shrine","🏯":"castle","📍":"place"};\nfunction catalog() {\n  const files = {};\n  Object.keys(__IMGS).forEach(k => { const id = k.replace(\'cover_\', \'\'); files[id] = [k]; });\n  Object.entries(window.__variants).forEach(([id, list]) => { files[id] = (files[id] || []).concat(list); });\n  return { ids: IDS, files };\n}\nconst TRIPS = [\n  { id: \'tw27\', name: \'Taiwan\', emoji: \'🇹🇼\', start_date: \'2027-01-31\', end_date: \'2027-02-10\' },\n  { id: \'kr26\', name: \'Seoul\', emoji: \'🇰🇷\', start_date: \'2026-12-22\', end_date: \'2026-12-25\' },\n  { id: \'nb26\', name: \'Ningbo\', emoji: \'🇨🇳\', start_date: \'2026-12-15\', end_date: \'2026-12-17\' },\n  { id: \'tw26\', name: \'Taiwan 返家\', emoji: \'🇹🇼\', start_date: \'2026-11-22\', end_date: \'2026-11-29\' },\n  { id: \'it2025\', name: \'Italy Travel\', emoji: \'🇮🇹\', start_date: \'2025-09-28\', end_date: \'2025-10-08\' },\n  { id: \'jp2025\', name: \'Japan Travel\', emoji: \'🇯🇵\', start_date: \'2025-05-02\', end_date: \'2025-05-07\' },\n  { id: \'us2024\', name: \'US Travel\', emoji: \'🇺🇸\', start_date: \'2024-04-26\', end_date: \'2024-05-26\' },\n];\nconst API = {\n  apiBoot: () => ({ trips: JSON.parse(JSON.stringify(window.__trips || TRIPS)), me: \'me@example.com\', pins: [] }),\n  apiCoverCatalog: () => catalog(),\n  apiImage: id => ({ dataUrl: __IMGS[id] || __IMGS[String(id).replace(/_\\d+$/, \'\')] }),\n  apiCover: e => ({ file_id: \'cover_\' + (IDS[e] || \'travel\'), credit: \'AI 生成\' }),\n  apiMapPins: () => ({ pins: [] }),\n};\nfunction runner(ok, fail) {\n  return new Proxy({}, { get(_, k) {\n    if (k === \'withSuccessHandler\') return h => runner(h, fail);\n    if (k === \'withFailureHandler\') return h => runner(ok, h);\n    return (...a) => setTimeout(() => { try { ok && ok(API[k] ? API[k](...a) : {}); } catch (e) { fail && fail(e); } }, 30);\n  } });\n}\nwindow.google = { script: { run: runner() } };\n</script>'
html = (ROOT / 'apps-script' / 'Index.html').read_text(encoding='utf-8')
k = html.index('<script')
(OUT / 'index.html').write_text(html[:k] + STUB + html[k:], encoding='utf-8')
print('open', OUT / 'index.html')
