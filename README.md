# Travel Journal · 手機版

旅行規劃與紀錄的手機版（PWA）。資料存在自己的 Google 試算表，透過 Apps Script 同步；
App 外殼和行程資料都存在手機上，打開就能用；記帳、改行程先存在手機，有網路時自動送回試算表。

這個儲存庫只放前端（`index.html`、`sw.js`、`manifest.webmanifest`、圖示）。
後端 `Code.gs` 貼在試算表的 Apps Script 專案裡；同步網址與密鑰只存在使用者的裝置上，不在這裡。
