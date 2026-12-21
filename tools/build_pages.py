#!/usr/bin/env python3
"""把 apps-script/Index.html 做成 GitHub Pages 手機版（PWA）。

用法：python3 tools/build_pages.py <輸出資料夾>
  例：python3 tools/build_pages.py ../travel-journal   （公開的 Pages repo 的本機 clone）
會寫入 index.html（加上 manifest／圖示的 <head> 標籤）、sw.js（快取版本自動更新）、manifest、圖示、.nojekyll、README.md。
"""
import hashlib, pathlib, shutil, sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
out = pathlib.Path(sys.argv[1] if len(sys.argv) > 1 else ROOT / 'dist-pages').resolve()
out.mkdir(parents=True, exist_ok=True)

HEAD = """<link rel="manifest" href="manifest.webmanifest">
<link rel="icon" type="image/png" href="icon-192.png">
<link rel="apple-touch-icon" href="icon-180.png">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-status-bar-style" content="default">
<meta name="apple-mobile-web-app-title" content="Travel Journal">
<meta name="theme-color" content="#EDF1F4" media="(prefers-color-scheme: light)">
<meta name="theme-color" content="#0F1923" media="(prefers-color-scheme: dark)">
"""
html = (ROOT / 'apps-script' / 'Index.html').read_text(encoding='utf-8')
if 'rel="manifest"' not in html:
    k = html.index('<title>')
    html = html[:k] + HEAD + html[k:]
(out / 'index.html').write_text(html, encoding='utf-8')
# 舊版離線快取只攔截已存的路徑，另外提供未預先快取的更新入口。
(out / 'latest.html').write_text(html, encoding='utf-8')
for f in ['manifest.webmanifest', 'icon-180.png', 'icon-192.png', 'icon-512.png']:
    shutil.copy(ROOT / 'pages' / f, out / f)
h = hashlib.sha1()
for f in ['index.html', 'manifest.webmanifest', 'icon-180.png', 'icon-192.png', 'icon-512.png']:
    h.update((out / f).read_bytes())
sw = (ROOT / 'pages' / 'sw.js').read_text(encoding='utf-8')
import re
sw = re.sub(r"const CACHE = 'tj-[0-9a-f]+';", f"const CACHE = 'tj-{h.hexdigest()[:8]}';", sw)
(out / 'sw.js').write_text(sw, encoding='utf-8')
(out / '.nojekyll').write_text('')
(out / 'README.md').write_text("""# Travel Journal · 手機版

旅行規劃與紀錄的手機版（PWA）。資料存在自己的 Google 試算表，透過 Apps Script 同步；
App 外殼和行程資料都存在手機上，打開就能用；記帳、改行程先存在手機，有網路時自動送回試算表。

這個儲存庫只放前端，由私人開發 repo 的 tools/build_pages.py 產生，請不要直接改這裡的 index.html。
後端 Code.gs 貼在試算表的 Apps Script 專案裡；同步網址與密鑰只存在使用者的裝置上，不在這裡。
""", encoding='utf-8')
print('built', out, 'cache', h.hexdigest()[:8])
