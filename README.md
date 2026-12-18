# Travel Journal

旅行規劃＋旅途紀錄 App。資料庫是 Google 試算表，後端是 Google Apps Script；手機版（PWA）由這個 repo 自動部署到 GitHub Pages：<https://hamunism-ux.github.io/travel-journal/>

- 接手開發：先讀 [`HANDOFF.md`](HANDOFF.md)；給 AI 程式助理（Codex 等）的守則在 [`AGENTS.md`](AGENTS.md)。
- ⚠️ 這是**公開** repo：不要放金鑰、同步網址或任何行程個人資料。

## 更新方式（給使用者）

| 改了什麼 | 你要做的事 |
|---|---|
| `apps-script/Index.html`（介面） | ① 上傳到雲端硬碟「[Active] Travel Journal」資料夾（跟以前一樣，網頁版立刻生效）② 同一個檔案上傳到 GitHub 的 `apps-script` 資料夾（Add file → Upload files → Commit changes），手機版約 1～2 分鐘後自動更新。AI 用 Codex 開了 pull request 的話，只要按 **Merge** 就兩邊都更新。首頁最下方的版本號會變成新的 |
| `apps-script/Code.gs`（後端） | 試算表 → 擴充功能 → Apps Script → 打開 `Code.gs` → 全選貼上 → 存檔 → 部署 → 管理部署作業 → **兩個部署作業都**「✏️ 編輯 → 版本：新版本 → 部署」 |
| `apps-script/appsscript.json`（權限） | 編輯器「專案設定」勾選「在編輯器中顯示 appsscript.json」→ 貼上存檔 → 執行任一選單功能重新授權 |
| 新封面照片 `cover_<id>_N.jpg` | 丟進雲端硬碟資料夾裡的 `covers` → 編輯器選 `checkCovers` 執行 |

萬一更新後網頁版打不開：在網頁版網址後面加 `?src=drive`、`?src=github` 或 `?src=project`，改用指定來源的介面。

所有資料（試算表、票券、照片、封面）都在你的 Google 雲端硬碟，GitHub 只放程式。

## 試算表選單「🧳 Travel Journal」

- **① 初始化資料表**：建立或補齊分頁與欄位。
- **③ 從雲端硬碟連結票券圖片**：依檔名把票券圖片配對到行程，不會搬動檔案。
- **設定 OpenAI API 金鑰（海報 AI 文案）**：到 platform.openai.com 建立金鑰後貼上。
- **開啟 App**：顯示網頁版網址。
- **📱 設定手機版**：貼上存取權為「所有人」的部署網址，產生連線碼與 QR code。
- **📱 顯示手機版 QR code**：之後換手機或換電腦時使用。
- **重新產生手機版密鑰**：手機遺失時使用，舊的連線碼會失效。

## 日常使用重點

- **行程**：上方日期列點一下就跳到那天；旅行中打開會停在今天。交通類項目可以選「空／陸／海」。
- **票券**：點行程裡的票根按鈕就能看票券。出發前在 Wi-Fi 下按「全部下載到這台裝置」。
- **花費**：用實際支付的幣別記帳，會依當天匯率換算 USD／CNY／TWD。手機版離線也能記，有網路時自動同步。
- **海報**：旅行頁右上角的相框圖示可以產生海報，能挑 3 張相簿照片。AI 文案送給 OpenAI 的只有旅行名稱、日期、城市、每日主題、行程標題，不送任何金額、地址、確認碼。
- **電腦版**：用 Chrome 打開手機版網址，網址列的「安裝」圖示可以裝成 App。

## 注意

- 網頁版（Apps Script）需要網路。手機版有離線快取，但登機證這類一定要拿得出來的票券，仍建議另存到手機相簿。
