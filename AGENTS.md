# AGENTS.md — Travel Journal

Read `HANDOFF.md` first. It holds the architecture, the data model, the user's preferences and the decisions that are already settled.

## The user
- Talk to the user in Traditional Chinese (Taiwan usage). The app UI is also Traditional Chinese.
- Keep replies short. The user is not a programmer.
- Every delivery must say:
  - what changed;
  - where each file goes, keeping the user's existing habit: upload `Index.html` to the Google Drive folder "[Active] Travel Journal" and also to `apps-script/` on GitHub for the phone app (or just merge your pull request); paste `Code.gs` into the Apps Script editor;
  - whether the Apps Script deployments must be updated to a new version (always yes when Code.gs changed).
- Test your own work before handing it over. Do not ask the user to test things you can check yourself.

## Repo layout
- `apps-script/Code.gs`: the backend. The user pastes it into the Apps Script project bound to the Google Sheet. Any change needs **both** web-app deployments updated to a new version.
- `apps-script/Index.html`: the entire frontend in one file (about 250 KB, vanilla JS and CSS).
  - The Apps Script web app reads it from two places and serves whichever has the higher `APP_VERSION` `#N`: the user's Google Drive folder (the user's habit is to upload the new file there) and `main` on GitHub via raw.githubusercontent.com (10-minute cache).
  - `.github/workflows/pages.yml` rebuilds and deploys the PWA whenever this file changes on `main`.
  - **Always increase `APP_VERSION` (`'YYYY-MM-DD #N'`, N + 1) on every change.** Otherwise the new version is not picked.
  - A broken merge breaks the web app and the PWA. Test before you open the pull request.
- `tools/build_pages.py <out_dir>`: builds the PWA from `apps-script/Index.html` and `pages/`. The workflow runs it.
- Root-level `index.html`, `sw.js`, `manifest.webmanifest`, `icon-*.png` and `.nojekyll` are the old hand-built PWA. Do not edit them; delete them once the Actions deployment works.
- `tools/make_harness.py`: builds `tests/harness/index.html`, which runs the frontend in a browser with a fake backend and the real cover images.
- `tests/*.js`: `node tests/openai_copy_test.js`, `node tests/doget_source_test.js`.
- `covers/`: the AI-generated destination cover images and the brief for the next batch.

## Rules
- For requested Travel Journal changes, test first, then merge your own pull request into `main` without asking for separate confirmation. Verify any resulting deployment and report its status. Leave unrelated pull requests alone.
- All user data lives in the user's Google Drive (the spreadsheet and the "[Active] Travel Journal" folder). GitHub holds code only. Do not move or migrate data.
- This repo is **public**. Never commit secrets, the sync URL, the user's email, or personal travel data (hotels, addresses, confirmation codes, seed/import files). Those exist only in the user's private handoff zip.
- Secrets live only in Apps Script Script Properties: `SYNC_TOKEN`, `OPENAI_API_KEY`. Never hard-code them.
- Any new backend function that the PWA calls must be added to `remoteApi_()` in Code.gs.
- Saves in the frontend are local-first: they go to the outbox in `save()`, `saveMany()` and `remove()`. Keep that path for the list types in `LOCAL_FIRST`.
- Avoid regex literals that contain `/`, quotes or `</` inside Index.html. Pasting into Apps Script once corrupted them; use string operations instead.
- Use base64 data URIs for CSS backgrounds. Unescaped quotes break the whole stylesheet in iOS Safari.
- Show all times in 24-hour format, as local time, with English three-letter month names.
- Never show money on the home page.
- Before delivering, make sure every inline `<script>` in Index.html parses: `npx acorn --ecma2022 --silent` on each extracted script, or `new Function`.
