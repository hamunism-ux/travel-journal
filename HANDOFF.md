# 交接包：Travel Journal（旅行規劃＋旅途紀錄 App）　v37

> 產生日期：2026-12-18　｜　來源：與 Claude 的開發對話（2026-10-25 起）　｜　附件：有
>
> 用法：這份文件和完整程式放在 GitHub repo `hamunism-ux/travel-journal`（**公開**）。ChatGPT 接上 GitHub 後可以直接讀；要改程式請用 ChatGPT 裡的 **Codex**，它會開 pull request，使用者按 Merge 後自動生效。含個人資料的檔案（原始 Word 行程檔、匯入用 seed 檔、含行程備註的截圖）**不在 GitHub**，只在使用者自己保存的交接 zip 的 `private/` 資料夾。不能讀 GitHub 時：把 zip 解壓縮，上傳「交接檔案-整包上傳」資料夾裡的單檔（不要上傳 zip），再貼下方「啟動指令」。

---

## 0. 啟動指令（複製這段貼給新的 AI）

```
我在做 Travel Journal：一個用 Google 試算表當資料庫、Google Apps Script 當後端的旅行規劃＋旅途紀錄 App，手機版放在 GitHub Pages。目前版本 #37（Index.html）。
程式和交接文件在我的 GitHub repo hamunism-ux/travel-journal（公開 repo，不要放任何個人資料或金鑰），請先讀根目錄的 HANDOFF.md 和 AGENTS.md，再看 apps-script/Code.gs 和 apps-script/Index.html。
我不是工程師，但會操作 Apps Script 編輯器、部署、GitHub 網頁、上傳檔案；我常用截圖回報問題。
請用繁體中文（台灣用語）跟我對話，App 介面也是繁體中文。回覆簡潔，每次交付都要明確告訴我：改了什麼、要更新哪幾個檔案、貼到哪裡或上傳到哪裡、要不要重新部署。
改完要自己先測（語法檢查、能測的就跑測試、看畫面），不要讓我當測試員。
HANDOFF.md 第 7 節是已定案的決策，不用重新討論，也不要重提標成「已不採用」的方案。
今天想做：（填入）
```

---

## 1. 一句話

把使用者原本手工維護的 Word 旅行檔，變成住在自己 Google 帳號裡的旅行 App：出發前規劃行程、旅途中查票券和記帳、結束後成為旅行紀錄。手機（iPhone）和電腦都能用，只給使用者本人用。

**資料全部在使用者自己的 Google 雲端硬碟**：行程、花費、清單在 Google 試算表；票券、相簿照片、海報、封面在試算表所在的資料夾「[Active] Travel Journal」。GitHub 只放程式，不放任何資料。從 Claude 遷移到 ChatGPT 沒有搬動任何資料，App 網址、試算表、雲端硬碟資料夾、手機主畫面上的 App 都照舊。

## 2. 使用者背景與偏好

- **身分與環境**：個人使用者，家在台北和上海兩地（時區 Asia/Shanghai）。主要用 iPhone（Safari、加到主畫面），也用電腦 Chrome。iPhone 地區設定可能是中國大陸，所以 🇹🇼 emoji 會被系統隱藏（見第 8 節）。
- **技術程度**：不寫程式，但能照步驟操作：
  - Apps Script 編輯器：貼程式、存檔、選函式執行、看執行記錄。
  - 部署：新增部署作業、編輯成新版本。
  - 指令碼屬性、雲端硬碟上傳、GitHub 網頁（建 repo、開 Pages）。
- **溝通方式**：
  - 用中文描述需求，常附 iPhone 或電腦截圖。
  - 喜歡你直接做好再給他看。只有真的有歧義時才問，而且最好給選項。
  - 每次交付要說清楚改了什麼、更新哪幾個檔案、放到哪裡、要不要重新部署，並附畫面截圖或對照圖。
- **語言**：對話用繁體中文（台灣用語）；App 介面繁體中文；日期月份用英文三字母縮寫（`Jan 31`），時間一律 24 小時制。
- **敏感點**：
  - 手機上要快：載入慢、圖片慢他都會注意到。
  - 畫面要簡潔，不要多餘的字和裝飾。
  - 要有「旅行感」：登機證、護照章、航空信封等元素。
  - 首頁不顯示金錢。
- **不要做的事**：見第 7 節「已不採用」。另外：
  - 不要叫他自己測。
  - 不要一次丟一長串他看不懂的技術名詞。
  - 不要假設他會用終端機。

## 3. 架構

```
                 ┌──────────── iPhone / 電腦 ────────────┐
                 │                                        │
  (A) Apps Script 網頁版                    (B) GitHub Pages 手機版（PWA）
  https://script.google.com/.../exec        https://hamunism-ux.github.io/travel-journal/
  部署 1：存取權「只有我自己」               repo hamunism-ux/travel-journal：GitHub Actions 用 tools/build_pages.py 產生並發布
  google.script.run 呼叫後端                  fetch POST（Content-Type: text/plain）到部署 2，每次帶密鑰
                 │                                        │
                 └──────────► Code.gs（Apps Script，綁在試算表上）◄──┘
                              部署 2：存取權「所有人」＝同步端點 doPost（token 驗證）
                              doGet：只給本人看網頁；非本人只看到一行字
                              │
      ┌───────────────────────┼─────────────────────────────┬──────────────────────┐
  Google 試算表（資料庫）   Google 雲端硬碟                     外部服務                    指令碼屬性（金鑰）
  11 個分頁，見第 6 節       試算表所在資料夾「[Active] Travel   fawazahmed0 currency-api    SYNC_URL、SYNC_TOKEN、
                             Journal」：                        （jsDelivr，歷史匯率）       PAGES_URL（選填）、
                             · Index*.html（介面備援，見下）    Maps Geocoder（城市座標）    OPENAI_API_KEY、
                             · covers/cover_<id>[_N].jpg         OpenAI Responses API        OPENAI_MODEL（選填）
                             · 每趟旅行的票券資料夾              （海報 AI 文案）
                             · 海報、相簿照片
```

- **前端只有一個檔**：`apps-script/Index.html`（約 250 KB，原生 JS＋CSS，沒有框架）。同一份檔案有三種用法：
  - Apps Script 網頁版：doGet 同時看 GitHub（`raw.githubusercontent.com/.../main/apps-script/Index.html`，快取 10 分鐘）和雲端硬碟資料夾裡最新的 `Index*.html`，**用 `APP_VERSION` 的 #N 較大的那份**（同版本用 GitHub；內容不完整的會被跳過）；兩邊都沒有才用 Apps Script 專案裡的 `Index`。所以 **`APP_VERSION` 每次都必須往上加**，否則新版不會被選中。
  - 手機版：經 build 腳本加上 PWA 標籤。
  - 本機測試：tools/make_harness.py。
  - 程式用 `HAS_GAS` 判斷目前是哪一種。
- **本地優先（local-first）**：記帳、行程、票券資訊、清單、每日主題這幾類，按儲存時：
  1. 先改畫面和本機快取。
  2. 再排進 `tp.outbox` 佇列，背景送到試算表。
  - 送不出去會指數退避重試；同一筆的多次修改會合併。
  - 從伺服器拉回的資料，會再疊上還沒送出的變更。
  - 新紀錄的 id 由前端產生（`ex_xxxxxxxxxx` 這種格式），後端 apiSave 會保留這個 id。
- **快取**：
  - IndexedDB 存行程 bundle、票券、縮圖、封面，每次讀取有 2 秒逾時。
  - 開 App 先用快取畫面，再背景同步。
  - 圖片先直連 `drive.google.com/thumbnail?id=..&sz=wN&authuser=me`，失敗再走伺服器 apiImage／apiImages。
- **手機版連線**：
  - 「連線碼」＝ base64url 編碼的 `{"u": 同步網址, "t": 密鑰}`。
  - 連結格式是 `<Pages網址>#c=<連線碼>`。
  - 試算表選單「📱 顯示手機版 QR code」會產生 QR code 和連結。

## 4. 檔案對應表

GitHub repo `hamunism-ux/travel-journal`（公開）的結構，與交接 zip 的對應：

| repo 裡的位置 | zip「交接檔案-整包上傳」裡的檔名 | 部署到哪裡／用途 |
|---|---|---|
| `HANDOFF.md` | HANDOFF.md | 本文件 |
| `AGENTS.md` | AGENTS.md | 給 Codex／ChatGPT 的工作守則（Codex 會自動讀取） |
| `README.md` | README.md | 安裝、更新、日常使用說明（給使用者） |
| `apps-script/Code.gs` | Code.gs | 後端。貼進試算表的 Apps Script 專案 `Code.gs`，改了要更新兩個部署作業（**GitHub 改了不會自動生效**） |
| `apps-script/Index.html` | Index.html | 前端。網頁版：使用者上傳到雲端硬碟資料夾、或合併到 GitHub main，版本號大的生效。手機版：GitHub main 上的這個檔有變動時，Actions 自動重新發布 |
| `apps-script/appsscript.json` | appsscript.json | Apps Script 資訊清單（權限、網頁應用程式設定）。編輯器要先在「專案設定」勾選「顯示 appsscript.json」 |
| `.github/workflows/pages.yml` | pages.yml | 自動部署手機版：main 的 Index.html、pages/、build 腳本有變動就 build＋發布 |
| `pages/sw.js`、`pages/manifest.webmanifest`、`pages/icon-*.png` | sw.js、manifest.webmanifest | 手機版的 service worker 樣板、PWA 設定、圖示（圖示不在上傳資料夾） |
| `tools/build_pages.py` | build_pages.py | `python3 tools/build_pages.py dist-pages` 產生手機版（Actions 會自動跑） |
| `tools/make_harness.py` | make_harness.py | 產生 `tests/harness/index.html`：假後端＋真封面，用瀏覽器看首頁 |
| `tests/openai_copy_test.js`、`tests/doget_source_test.js` | openai_copy_test.js、doget_source_test.js | `node tests/<檔名>`：用假物件測海報 AI 文案、介面來源順序 |
| `covers/images/cover_<id>.jpg`（47 張） | （不在上傳資料夾） | 第一批 AI 生成封面；使用者雲端硬碟 covers 資料夾裡也有一份 |
| `covers/manifest.json`、`covers/NOTES.md`、`covers/contact_sheet.jpg` | covers-manifest.json | 第一批封面的 prompt 與驗收紀錄 |
| `covers/batch2-brief/` | AI_Agent_Brief_Covers_Batch2.md、cover_list_v2.json | 第二批（60 張變化版）的生圖工作說明，尚未生成 |
| 根目錄 `index.html`、`sw.js`、`manifest.webmanifest`、`icon-*.png`、`.nojekyll` | — | **舊的手機版成品**（改用 Actions 部署之前的發布方式）。使用者把 Pages 來源改成 GitHub Actions、第一次自動部署成功後可以刪掉 |
| （不在 GitHub） | zip 裡 `private/SeedJapan2025.gs` | 一次性匯入 2025 日本行程（已匯入過）。US／Italy 的 seed 檔沒有保存（資料已在試算表） |
| （不在 GitHub） | zip 裡 `private/source-docs/*.docx` | 使用者原始的 Word 旅行紀錄（美國 2024、義大利 2025、日本 2025），含飯店、地址、確認碼 |
| （不在 GitHub） | zip 裡 `private/screenshots/` | 近期畫面對照圖（含行程備註） |

**這個 repo 是公開的**：不能放金鑰、同步網址、匯入用的行程資料、使用者的 email 或任何個人資料。

## 5. 部署／使用流程

### 第一次（已完成，重建時才需要）
1. 建 Google 試算表 → 擴充功能 → Apps Script，貼上 `Code.gs`、`appsscript.json`，新增 HTML 檔 `Index`（貼 Index.html）→ 存檔。
2. 試算表重新整理，出現選單「🧳 Travel Journal」→「① 初始化資料表」。第一次執行會跳出授權畫面，看到「Google 尚未驗證這個應用程式」時，按「進階」→「前往（不安全）」→「允許」。
3. 部署 1：部署 → 新增部署作業 → 網頁應用程式，執行身分「我」、存取權「**只有我自己**」→ 這是網頁版網址。
4. 部署 2：再新增一個部署作業，執行身分「我」、存取權「**所有人**」→ 這是手機版同步網址。
5. 選單「📱 設定手機版」貼上部署 2 的網址 → 會產生密鑰、連線碼、QR code。
6. `Index.html` 上傳到試算表所在的雲端硬碟資料夾（介面也會從 GitHub 讀，兩邊取較新的版本）。雲端硬碟設定裡的「將上傳的檔案轉換為 Google 文件格式」要關掉，否則 .html 會被轉成文件。
7. 封面：把 `covers/images/` 裡的檔案放進該資料夾下的 `covers` 子資料夾，在編輯器執行 `checkCovers` 檢查。
8. 海報 AI 文案：選單「設定 OpenAI API 金鑰」貼上 `sk-...`。
9. 手機版：在 repo 的 Settings → Pages，Source 選「**GitHub Actions**」。用手機掃 QR code，在 Safari 打開後按「分享 → 加入主畫面」。電腦 Chrome 從網址列的「安裝」圖示安裝成 App。

### 之後每次更新（使用者希望習慣盡量不變）

使用者在 Claude 時期的習慣是：**AI 給檔案 → 他把 Index.html 上傳到雲端硬碟、把 Code.gs 貼進編輯器並重新部署**。這個流程完全保留，只多一個「手機版」的步驟：

| 改了什麼 | 使用者要做的事 | 備註 |
|---|---|---|
| `Index.html`（介面） | ① 上傳到雲端硬碟「[Active] Travel Journal」資料夾（**跟以前一樣**；重複上傳變成 `Index (1).html` 也可以）→ 網頁版立刻生效。② 同一個檔案上傳到 GitHub：repo → 進入 `apps-script` 資料夾 → Add file → Upload files → 拖進去 → Commit changes → 手機版約 1～2 分鐘後自動更新 | 若 AI 是用 Codex 直接開 pull request，使用者只要按 **Merge**，①② 都不用做（網頁版約 10 分鐘內從 GitHub 讀到） |
| `Code.gs`（後端） | 貼進編輯器、存檔，**兩個部署作業都**「管理部署作業 → ✏️ 編輯 → 版本：新版本 → 部署」（**跟以前一樣**） | GitHub 上的 Code.gs 只是存檔備查，不會自動生效；改完也請同步更新 repo 裡的檔案 |
| `appsscript.json`（權限） | 編輯器貼上存檔，執行任一函式重新授權 | 很少需要 |

給接手 AI 的交付規則：
1. 每次改 `Index.html` 都把 `APP_VERSION`（格式 `'YYYY-MM-DD #N'`）的 #N 加 1。介面來源靠它挑新版本，首頁最下方也會顯示，讓使用者確認更新成功。
2. 交付時直接給檔案，並寫清楚「這個檔案放哪裡、要不要重新部署」，就像上表。
3. 有 Codex 時優先開 pull request，並同時更新 repo 裡的 `apps-script/` 檔案，讓 GitHub 永遠是最新原始碼。
4. 萬一新版介面壞掉：網頁版網址加 `?src=drive`、`?src=github` 或 `?src=project` 可指定來源；上傳一份版本號更大的修正版到雲端硬碟即可蓋過。

- **環境變數／指令碼屬性**（Apps Script「專案設定 → 指令碼屬性」）：
  - `SYNC_URL`：部署 2 的 /exec 網址（由選單寫入）
  - `SYNC_TOKEN`：40 字元密鑰（自動產生；選單「重新產生手機版密鑰」可換掉）
  - `PAGES_URL`：選填，預設 `https://hamunism-ux.github.io/travel-journal/`
  - `OPENAI_API_KEY`：海報 AI 文案用（由選單寫入）
  - `OPENAI_MODEL`：選填，預設 `gpt-6-luna`
  - `INDEX_URL`：選填，介面來源網址，預設 GitHub main 分支的 `apps-script/Index.html`
  - `INDEX_SOURCE`：選填，`drive`＝只用雲端硬碟的版本、`github`＝只用 GitHub 的版本；不設＝兩邊比版本號
  - 舊的 `ANTHROPIC_API_KEY`、`ANTHROPIC_MODEL` 已不使用（設定 OpenAI 金鑰時會自動刪掉前者）

## 6. 資料模型與關鍵細節

### 試算表分頁（`SCHEMA`，在 Code.gs 開頭）
程式讀取時，缺少的分頁或欄位會自動補在最右邊，舊資料不必遷移。**第一列欄位名稱不能改。**

| 分頁 | 欄位 | 特殊約定 |
|---|---|---|
| Trips | id, name, emoji, extra_emoji, start_date, end_date, base_currency, alt_currency, budget_total, fx, folder_id, cover_file_id, poster_copy, notes, created_at, updated_at | `emoji`＝主要目的地（決定封面）；`extra_emoji`＝其他目的地，逗號分隔；`fx`、`poster_copy` 是 JSON；`cover_file_id` 有值＝使用者自己上傳的封面 |
| Legs | id, trip_id, name, emoji, start_date, end_date, currency, lat, lng, sort, notes | 城市／區段；`currency`＝當地貨幣（記帳時依日期自動帶入）；lat/lng 由 Geocoder 補 |
| Days | id, trip_id, date, title, notes | 每日主題選填，沒填就不顯示 |
| Items | id, trip_id, date, end_date, time, end_time, type, mode, title, from, to, status, leg_id, address, url, confirmation, details, ticket_ids, sort, created_at, updated_at | `type` ∈ 行 住 食 衣 育 樂 公事 其他；`mode`（只用於「行」）∈ air／land／sea，空白時依內容推測（`modeOf()`）；時間一律當地時間；住宿沒填 end_date 時自動＝隔天；`status`：skip＝不算，booked＝已訂（介面已沒有勾選功能，欄位保留）；`ticket_ids` 逗號分隔 |
| Tickets | id, trip_id, code, title, source, confirmation, files, notes, created_at, updated_at | `code` 是 A01、A02… 自動編號；`files` 是 JSON 陣列（雲端檔案） |
| Expenses | id, trip_id, date, category, title, amount, currency, fx_rate, amount_base, item_id, ticket_ids, notes, created_at, updated_at | 以實際支付的貨幣記錄；`amount_base`＝換算成旅行基準幣；可手動覆寫匯率 |
| Budgets | id, trip_id, category, amount, sort | 各類別預算 |
| Checklist | id, trip_id, text, done, notes, ticket_ids, sort, created_at, updated_at | 行前清單；新旅行可沿用上一趟 |
| Rates | id, date, rates, source, fetched_at | 每日歷史匯率快取 |
| Covers | id, file_id, title, credit, credit_url, fetched_at | 依目的地 emoji 快取主封面的檔案 id |
| Photos | id, trip_id, file_id, name, width, height, caption, sort, created_at, updated_at | 相簿；刪除時檔案丟垃圾桶 |

### 後端 API（Code.gs）
- 網頁版與手機版共用：
  - 啟動與讀取：apiPing、apiBoot（trips＋上次那趟的 bundle＋地圖圖釘）、apiListTrips、apiGetTrip
  - 寫入：apiSave、apiSaveMany、apiDelete、apiCreateTrip、apiDeleteTrip
  - 檔案與圖片：apiUpload（票券）、apiThumbs、apiImages、apiImage、apiUploadPhoto
  - 封面：apiCover（某目的地的主封面）、apiCoverCatalog（covers 資料夾裡所有封面與變化版，快取 6 小時）、apiSetTripCover
  - 其他：apiMapPins、apiRates
  - 海報：apiPosterCopy、apiSavePosterCopy、apiSavePoster、apiExportDoc（匯出成 Google 文件）
- 手機版能呼叫的清單在 `remoteApi_()`，新增 API 時要一併加進去。
- `apiSyncInfo` 只給網頁版用，故意不放進清單，所以密鑰不會經由同步網址流出。
- 寫入都包在 `withLock_`（LockService）裡。

### 試算表選單「🧳 Travel Journal」
① 初始化資料表／② 匯入 2024 美國、2025 義大利、2025 日本行程（一次性；US／Italy 的函式所在 seed 檔若已刪除，點了會報錯，屬正常）／③ 從雲端硬碟連結票券圖片／設定 OpenAI API 金鑰／開啟 App／📱 設定手機版／📱 顯示手機版 QR code／重新產生手機版密鑰。編輯器裡另有 `checkCovers`、`authorizeExternal` 可手動執行；函式下拉選單只列出目前打開的那個檔案裡的函式。

### 封面規則（#37）
- 目的地 emoji → 封面 id 的對照在 `COVER_IDS`（Code.gs），共 47 個，例如 🇹🇼→taiwan、🇯🇵→japan、✈️→travel。
- 檔名規則：`covers/cover_<id>.jpg` 是主圖，`cover_<id>_2.jpg`、`_3`… 是變化版，丟進資料夾就會自動使用。
- 首頁從上到下依序分配，每張卡片不重複，挑選順序：
  1. 主要目的地的各張
  2. 其他目的地的各張
  3. 相近主題（`COVER_RELATED`，例如 taiwan→food、japan→fuji/tokyo/shrine/castle）
  4. 全部用完才重複
- 結果是決定性的：每台裝置結果一樣；旅行頁、海報、設定預覽也用同一張。
- 使用者自己上傳的封面不參與分配。
- 裁切焦點設定在 `COVER_FOCUS`（依封面 id）。

### 其他細節
- **家**：台北、上海，地圖上用不同顏色的圖釘標示（`HOMES`）。
- **幣別選單**：TWD USD CNY JPY KRW EUR GBP HKD SGD THB AUD CAD CHF VND MYR；花費頁可切換用 USD／CNY／TWD 檢視。
- **航班卡**：跨日抵達標 +1，天數差限制在 −1～+3。
- **海報**：canvas 繪製，有資訊版與故事版兩種。最多放 3 張相簿照片。AI 文案有四種風格：文青、幽默、簡約、英文。
- **AI 文案送出的資料**：只送旅行名稱、日期、城市、每日主題、行程標題。不送金額、預算、確認碼、地址，prompt 也明令不提錢。
- **AI 文案的 API 設定**：OpenAI Responses API，strict json_schema 結構化輸出，`reasoning.effort: low`。
- **本機儲存鍵（localStorage `tp.*`）**：cfg（手機版連線）、outbox（待同步）、theme、lastTrip、view、dispCur、lastCur、lastSync、me、coverCat、autoCover。

## 7. 已定案的決策（不要重新討論）

| 決策 | 理由 | 曾考慮但否決／後來推翻的方案 |
|---|---|---|
| 資料庫用 Google 試算表、後端用 Apps Script | 免費、資料留在自己帳號、試算表可直接編輯 | — |
| 手機版用 GitHub Pages＋本地優先同步 | Apps Script 網頁開啟慢；照使用者另一個專案 Personal-Ledger 的做法 | 只靠 Apps Script 網頁＋快取（不夠快，保留為網頁版） |
| 介面同時從雲端硬碟和 GitHub 讀，版本號大的生效（2026-12-18 起） | 使用者想維持「上傳 Index.html 到雲端硬碟」的習慣；用 Codex 合併時也能直接生效 | 每次在編輯器貼 Index.html（**已不採用**，250 KB 的檔案曾貼壞導致 App 卡在「載入中」）；只從 GitHub 讀（**已不採用**，會讓上傳到雲端硬碟失效） |
| 原始程式放在公開 repo `travel-journal`，個人資料只留在使用者的 zip | 使用者想用現有的 repo；GitHub Pages 免費方案需要公開 repo | 另建私人 repo `travel-journal-dev`（**已不採用**） |
| 行程項目不做「已完成／已訂」勾選 | 使用者：這是計畫，行程變了直接改，勾不勾沒意義 | 左側圓圈切換已訂（**已不採用**） |
| 首頁不顯示金錢 | 使用者要求 | — |
| 首頁卡片不放國旗；國旗只出現在旅行頁標題，可多面並排 | 使用者要求 | 首頁卡片放國旗（**已不採用**） |
| 城市章、標籤一律擺正 | 使用者要求 | 傾斜的護照章（**已不採用**） |
| 目的地封面用 AI 生成的寫實照片，可換成自己上傳的照片 | 使用者要求 | Wikipedia 圖片（**已不採用**） |
| 交通方式由使用者手動選「空／陸／海」 | 自動判斷曾把 CI502（PVG T1→TPE T2）誤判成火車 | 只靠機場代碼自動判斷（**已不採用**，現在只用於舊資料的預設值） |
| 已結束的旅行在首頁用矮卡片 | 和還沒出發／旅行中的卡片做出視覺區隔 | 用灰階濾鏡區隔（**已不採用**，#37 起只輕微降飽和） |
| 首頁封面不重複，分配結果決定性 | 同國家多趟旅行會出現同一張照片 | 每台裝置各自記住分配結果（**已不採用**，會造成不同裝置顯示不一致） |
| 海報 AI 文案改用 OpenAI（`gpt-6-luna`） | 使用者要遷移到 ChatGPT | Claude API（**已不採用**，2026-12-18 移除） |
| 時間一律 24 小時制、當地時間；月份英文縮寫 | 使用者要求 | 原生 time 欄位（會跟著手機出現 AM/PM，**已不採用**） |
| 每日主題選填 | 使用者要求 | — |
| 手機版的待同步數字放在旅行頁「同步」按鈕的小徽章；首頁另有一行「N 筆待同步」 | 畫面簡潔 | 旅行頁標題列放膠囊標籤（**已不採用**，擠且被截斷） |

## 8. 核心原則與踩過的坑

- **速度優先**：
  - 能快取就快取，先畫畫面再背景同步。
  - 圖片直連雲端硬碟縮圖，失敗才走伺服器。
  - 地圖圖釘跟著首頁資料一起回傳。
- **改完自己測**：
  - 先前有完整的 Node 模擬 Apps Script 環境，加 Playwright 端到端測試。這些在一次工作環境重置時遺失了，目前只剩 `tests/openai_copy_test.js`、`tests/doget_source_test.js` 和 `tools/make_harness.py`。建議重建（見第 11 節）。
  - 交付前至少要用 JS parser 確認 Index.html 的所有 `<script>` 都能解析。
- **iOS Safari 的 CSS**：SVG data URI 裡有沒跳脫的引號時，Chrome 沒事，Safari 會讓整張樣式表失效。背景圖一律用 base64 data URI。
- **iPhone 日期欄**：點一下就會自動填入今天，曾讓航班顯示「+913」天。所以限制 −1～+3 天，存檔時也會驗證。
- **🇹🇼 emoji**：iPhone 地區設為中國大陸時，系統不顯示台灣國旗。App 用內建的向量國旗（`TW_FLAG`）代替。
- **時間欄位**：原生的 time 欄位會跟著手機設定變成 12 小時制，所以自製「時／分」兩個下拉選單（`time24`）。
- **canvas 跨網域圖片**：用了跨網域圖片後就無法匯出（Tainted canvas）。海報的圖片一律先經伺服器轉成 data URL。
- **Index.html 裡避免某些正規表示式**：含 `/`、引號、`</` 的 regex 字面值，貼到 Apps Script 時容易出事，用字串操作代替。世界地圖路徑資料 `WORLD` 拆成 160 字元一行。
- **Apps Script 部署**：
  - 改了 Code.gs，一定要「編輯部署作業 → 新版本」，存檔不會自動生效。
  - 網頁版有版本號，讓使用者一眼確認更新成功。
- **權限**：
  - 對外連線需要 `script.external_request`。
  - doGet 用 `userinfo.email` 判斷是不是本人：部署 2 是「所有人」，非本人只會看到一行字，看不到 App。
- **使用者有自己的資料夾結構**：不要搬動他的檔案。票券連結只建立對應，不移動檔案。
- **iPhone 主畫面 App 和 Safari 不共用儲存**：第一次從主畫面打開，可能要貼連線碼。手機版首頁最下方「連線與同步」可以重貼。
- **同步請求用 `text/plain`**：這樣不會觸發 CORS 預檢，Apps Script 才收得到。
- **AI 回覆可能被截斷**：
  - 早期用文字回 JSON 時，曾因中文引號或長度上限被截斷而解析失敗。
  - 現在用結構化輸出，並保留 `parseLooseJson_` 當備援。
  - 解析失敗時，原文會記在 Apps Script「執行項目」的紀錄裡。

## 9. 目前進度、待辦與未解問題

- **已完成（v37）**：
  - 行程、票券、相簿、花費、清單五個分頁。
  - 多幣別與歷史匯率。
  - 封面系統、足跡地圖、淺色／深色模式。
  - 海報＋AI 文案。
  - 雲端硬碟載入 Index.html。
  - 手機版 PWA 與本地優先同步。
  - 交通方式「空／陸／海」、多目的地。
  - 首頁矮卡片、封面不重複。
  - AI 文案改用 OpenAI。
  - 匯入 2024 美國、2025 義大利、2025 日本三趟旅行。
- **待使用者操作**：
  1. 把新的 `Code.gs`（OpenAI＋從 GitHub 讀介面的版本）貼進編輯器，兩個部署作業都更新成新版本。
  - 第一次執行會要求重新授權（多了連到 GitHub 的外部連線，權限範圍本來就有，通常不用）。
  - repo 的 Settings → Pages，Source 改成「GitHub Actions」，並確認 Actions 第一次部署成功；成功後可刪掉根目錄的舊成品檔。
  2. 選單「設定 OpenAI API 金鑰」。
  3. 實際按一次海報的「AI 寫文案」。OpenAI 這條路徑只用模擬回應測過，還沒用真金鑰測。
  4. 若 `gpt-6-luna` 不可用，在指令碼屬性設 `OPENAI_MODEL` 換一個有支援結構化輸出的模型。
- **待辦**：
  - 第二批封面（60 張變化版）：工作說明在 `covers/batch2-brief/`，請使用者交給他的生圖 AI agent。收到後：
    1. 驗收：尺寸 1536×1024、≤350 KB、主體在中間 40%、無文字。
    2. 放進雲端硬碟 covers 資料夾。
    3. 執行 `checkCovers`。
  - 曾提議把 `checkCovers` 加進試算表選單，使用者還沒回覆。
  - 曾提議海報上也並排多目的地的國旗，使用者還沒回覆。
  - 重建測試環境（見第 11 節）。
- **未解／未驗證**：
  - #37 的封面分配只在本機模擬環境測過，還沒在使用者手機上確認。
  - 使用者截圖中「Ningbo」的機場照、「US Travel」的大峽谷照片不在 AI 封面集裡，推測是他自己上傳的封面，因此不會被重新分配。

## 10. 版本摘要

- **10/25**：第一版。從使用者的 Word 檔匯入 2024 美國行程，做出試算表＋Apps Script 網頁 App，接著改成「旅行感」設計。
  - 修 iPhone 問題：Safari 樣式、日期欄、台灣國旗、24 小時制。
  - 加多幣別匯率、AI 封面（使用者另一個 AI 生成 47 張）、足跡地圖、深色模式、快取與圖片直連。
- **10/26**：
  - 匯入義大利、日本旅行。
  - 新增海報與 AI 文案（Claude）。
  - App 卡在「載入中」→ 改成從雲端硬碟讀 Index.html（#32）。
  - 海報標題縮小（#33）、交通方式空／陸／海（#34）。
- **10/28**：
  - GitHub Pages 手機版＋本地優先同步（#35）。
  - 已結束旅行改矮卡片、多目的地（#36）。
- **12/12**：首頁封面不重複、支援變化版封面、第二批封面工作說明（#37）。
- **12/18**：遷移到 ChatGPT。AI 文案改用 OpenAI；原始程式、工具、封面、交接文件放進 `travel-journal` repo；手機版改由 GitHub Actions 自動部署；網頁版同時從雲端硬碟和 GitHub 讀介面，版本號大的生效（保留使用者上傳到雲端硬碟的習慣）。

## 11. 建議下一步

1. 確認使用者完成第 9 節「待使用者操作」，並請他截一張海報 AI 文案成功的畫面。
2. 重建自動測試：
   - 用 Node 寫一個模擬 Apps Script 的環境（SpreadsheetApp、DriveApp、PropertiesService、CacheService、UrlFetchApp、Utilities、Session、HtmlService、ContentService、LockService），讓 Code.gs 能在本機跑 apiSave／apiGetTrip／doPost 等。
   - 再用 Playwright 開 `tools/make_harness.py` 產生的頁面做端到端測試：首頁、旅行頁、記帳、離線佇列。
3. 第二批封面到貨後，驗收並請使用者上傳，執行 `checkCovers`，再截首頁確認不重複。
4. 之後每做完一批功能，更新本文件的第 9、10 節與 `APP_VERSION`。
