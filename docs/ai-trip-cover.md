# Travel Journal #38 · AI 旅行封面

旅行建立後，在「旅行設定 → 封面照片」選「AI 生成封面」。先檢查摘要，移除任何個人資訊。只有按「搜尋並生成一張」才會將摘要交給 OpenAI。搜尋和生圖可能計費，放棄預覽也一樣。預覽只在介面中顯示，按「使用這張封面」才會立即存入 Google Drive 並更新該趟旅行。也可以沿用自動封面、上傳或恢復預設。

後端沿用現有 OpenAI 指令碼屬性及 Apps Script 權限。搜尋使用 OPENAI_MODEL 或後端預設模型，生圖使用 gpt-image-2.5-flare。專案須能使用搜尋和圖片生成。搜尋未完成時不呼叫圖片生成。

公開前端不內建私人住家座標。足跡地圖改從後端讀取選填指令碼屬性 HOME_MARKERS_JSON，格式為最多兩筆含 name、lat、lng 的 JSON 物件陣列，座標為數字。未設定時不顯示住家徽章，也不排除附近的旅行圖釘。生成封面不需要這項設定。

測試用 node tests/ai_cover_test.js，不使用真實帳號、行程或付費請求。未來上線需同步 Index.html 和 Code.gs 並更新兩個 Apps Script 部署。
