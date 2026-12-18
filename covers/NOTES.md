# Travel Journal 封面交付說明

## 交付與工具

共 47 張 AI 生成的寫實旅遊影像；不是實地拍攝的紀錄照片。
每張 JPEG 為 1536×1024、3:2，檔案大小不超過 350,000 bytes；封面圖片不含總覽圖上的檔名標籤。
manifest.json 保留原始清單與 prompt，並記錄實際 prompt、工具、尺寸、位元組數及 SHA-256。
工具／模型紀錄：
- Built-in image_gen (model not exposed)
- Built-in image_gen; model name not exposed
- built-in image_gen (model not exposed)
- built-in image_gen; model not disclosed
- image_gen built-in (model not exposed)
若工具未回傳底層模型版本，不能據此推定特定模型名稱；以 manifest 的實際紀錄為準。

## 使用條款（2026-10-25 查核）

OpenAI 官方 Terms of Use（2026-01-01 生效）「Content」規定：在使用者與 OpenAI 之間、且在法律允許範圍內，輸出歸使用者所有。依此可供個人非商業使用，但仍須遵守適用法律、使用政策及他人權利；這不是第三方建築、商標或其他權利全部獲得清除的法律保證。輸出也不保證獨一無二或完全準確。
官方條款：https://openai.com/policies/terms-of-use/
上述為個人服務條款；企業/API 帳戶或歐洲經濟區、瑞士、英國帳戶，應另核對頁面所連結的適用條款。

## 實際 prompt 調整

完整實際 prompt 逐項收錄於 manifest.json 的 prompt_used。與原稿不同的項目如下（包括構圖、無文字與風格補充，未必變更地點主題）：
- covers/cover_travel.jpg
- covers/cover_taiwan.jpg
- covers/cover_japan.jpg
- covers/cover_korea.jpg
- covers/cover_china.jpg
- covers/cover_hongkong.jpg
- covers/cover_macau.jpg
- covers/cover_thailand.jpg
- covers/cover_vietnam.jpg
- covers/cover_singapore.jpg
- covers/cover_malaysia.jpg
- covers/cover_indonesia.jpg
- covers/cover_philippines.jpg
- covers/cover_usa.jpg
- covers/cover_canada.jpg
- covers/cover_mexico.jpg
- covers/cover_uk.jpg
- covers/cover_france.jpg
- covers/cover_italy.jpg
- covers/cover_spain.jpg
- covers/cover_germany.jpg
- covers/cover_switzerland.jpg
- covers/cover_iceland.jpg
- covers/cover_europe.jpg
- covers/cover_australia.jpg
- covers/cover_newzealand.jpg
- covers/cover_dubai.jpg
- covers/cover_turkey.jpg
- covers/cover_newyork.jpg
- covers/cover_sanfrancisco.jpg
- covers/cover_lasvegas.jpg
- covers/cover_chicago.jpg
- covers/cover_tokyo.jpg
- covers/cover_fuji.jpg
- covers/cover_shrine.jpg
- covers/cover_castle.jpg
- covers/cover_nationalpark.jpg
- covers/cover_snowmountain.jpg
- covers/cover_island.jpg
- covers/cover_beach.jpg
- covers/cover_themepark.jpg
- covers/cover_heritage.jpg
- covers/cover_food.jpg
- covers/cover_ski.jpg
- covers/cover_roadtrip.jpg
- covers/cover_cruise.jpg
- covers/cover_place.jpg

## 重生、後製與逐張檢查紀錄

以下逐項收錄製作人員的補充紀錄；未記錄的項目不代表已進行某項檢查或重生。

### covers/cover_travel.jpg
- jpeg_quality：80
- qa_notes：Regenerated once for central wing framing. Visible wing tip and defining shape fit center crop; near wing base meets bottom edge. No text or branding. Full frame and central 40% crop visually inspected. Secondary scenery may extend outside crop.
- regenerations：1
- reference_urls：[]

### covers/cover_taiwan.jpg
- jpeg_quality：80
- qa_notes：Reviewed lantern stairway and coastal mountain context against Jiufen references; blank lanterns and no readable signs. Full frame and central 40% crop visually inspected. Secondary scenery may extend outside crop.
- regenerations：0
- reference_urls：["https://www.getyourguide.com/new-taipei-city-l87576/from-taipei-old-gold-rush-town-jiufen-guided-night-tour-t600044/"]

### covers/cover_japan.jpg
- jpeg_quality：62
- qa_notes：Regenerated once because first gate crossbar exceeded central 40%. Torii compared to photo references; donor inscriptions intentionally omitted. Full frame and central 40% crop visually inspected. Secondary scenery may extend outside crop.
- regenerations：1
- reference_urls：["https://www.youcouldtravel.com/travel-blog/how-to-have-the-best-experience-at-fushimi-inari-shrine/"]

### covers/cover_korea.jpg
- jpeg_quality：80
- qa_notes：Regenerated once for central framing. Compared main hall two-tier roof and terrace against Geunjeongjeon photo references; plaque omitted per no-text rule. Full frame and central 40% crop visually inspected. Secondary scenery may extend outside crop.
- regenerations：1
- reference_urls：["https://www.worldhistory.org/image/13347/gyeongbuk-palace-throne-room-building/"]

### covers/cover_china.jpg
- jpeg_quality：80
- qa_notes：Compared crenellated stone walls and watchtower forms to Mutianyu photographs; distant wall segment centered. Full frame and central 40% crop visually inspected. Secondary scenery may extend outside crop.
- regenerations：0
- reference_urls：["https://www.mutianyugreatwall.com/cnPhotograph-9"]

### covers/cover_hongkong.jpg
- jpeg_quality：78
- qa_notes：Compared skyline framing to Victoria Peak references. Main city cluster and water channel centered; no readable branding. Full frame and central 40% crop visually inspected. Secondary scenery may extend outside crop.
- regenerations：0
- reference_urls：["https://www.photohound.co/spot/victoria-peak-1002550"]

### covers/cover_macau.jpg
- jpeg_quality：76
- qa_notes：Facade silhouette and tiered Baroque ornament compared to St Paul photo references. Engraved lettering omitted. Calçada foreground follows supplied prompt rather than exact documentary paving. Full frame and central 40% crop visually inspected. Secondary scenery may extend outside crop.
- regenerations：0
- reference_urls：["https://www.timeout.com/hong-kong/attractions/macau"]

### covers/cover_thailand.jpg
- jpeg_quality：80
- qa_notes：Wat Arun prang silhouette compared with riverside photographs; flags and boat lettering excluded. Full frame and central 40% crop visually inspected. Secondary scenery may extend outside crop.
- regenerations：0
- reference_urls：["https://www.springnews.co.th/photo-story/804783"]

### covers/cover_vietnam.jpg
- jpeg_quality：80
- qa_notes：Karst geology and traditional battened junk sails checked against Ha Long Bay photo references; no lettering or flags. Full frame and central 40% crop visually inspected. Secondary scenery may extend outside crop.
- regenerations：0
- reference_urls：["https://portal.azertag.com/encyclopedia/post/3014"]

### covers/cover_singapore.jpg
- jpeg_quality：76
- qa_notes：Supertree lattice canopies and vegetated trunks compared with reference photos. Main tree centered and complete; no lettering. Full frame and central 40% crop visually inspected. Secondary scenery may extend outside crop.
- regenerations：0
- reference_urls：["https://www.visitsingapore.com/ja_jp/see-do-singapore/architecture/modern/gardens-by-the-bay/"]

### covers/cover_malaysia.jpg
- jpeg_quality：80
- qa_notes：Full image and central 40% crop visually reviewed; no prohibited elements detected.
- regeneration_notes：["One image_gen edit to widen framing and preserve both antenna tips in centered 16:9 crop."]
- reference_urls：["https://www.photohound.co/spot/klcc-park-2214"]

### covers/cover_indonesia.jpg
- jpeg_quality：80
- qa_notes：Full image and central 40% crop visually reviewed; no prohibited elements detected.
- regeneration_notes：[]
- reference_urls：["https://wanderon.in/blogs/ulun-danu-beratan-temple-in-bali"]

### covers/cover_philippines.jpg
- jpeg_quality：68
- qa_notes：Full image and central 40% crop visually reviewed; no prohibited elements detected. Primary focal subject retained; surrounding continuous mountain/coast landscape naturally extends past crop edges.
- regeneration_notes：[]
- reference_urls：[]

### covers/cover_usa.jpg
- jpeg_quality：80
- qa_notes：Full image and central 40% crop visually reviewed; no prohibited elements detected.
- regeneration_notes：["One regeneration: original buttes too large and cropped in central40%; replaced by distant skyline."]
- reference_urls：["https://nikocamera.com/monument-valley-forrest-gump-point/"]

### covers/cover_canada.jpg
- jpeg_quality：78
- qa_notes：Full image and central 40% crop visually reviewed; no prohibited elements detected. Primary focal subject retained; surrounding continuous mountain/coast landscape naturally extends past crop edges.
- regeneration_notes：[]
- reference_urls：["https://banffandbeyond.com/the-lake-with-the-twenty-dollar-view-moraine-lake/"]

### covers/cover_mexico.jpg
- jpeg_quality：80
- qa_notes：Full image and central 40% crop visually reviewed; no prohibited elements detected.
- regeneration_notes：["One regeneration: original pyramid base exceeded central40%; regenerated smaller."]
- reference_urls：["https://commons.wikimedia.org/wiki/File:Chichen_Itza_El_Castillo.JPG"]

### covers/cover_uk.jpg
- jpeg_quality：80
- qa_notes：Full image and central 40% crop visually reviewed; no prohibited elements detected.
- regeneration_notes：[]
- reference_urls：["https://www.archdaily.cl/cl/tag/big-ben"]
- content_adjustments：["Clock numerals replaced by plain ticks to honor prohibition on letters."]

### covers/cover_france.jpg
- jpeg_quality：80
- qa_notes：Full image and central 40% crop visually reviewed; no prohibited elements detected.
- regeneration_notes：[]
- reference_urls：["https://commons.wikimedia.org/wiki/File:La_Tour_Eiffel_vue_du_Trocad%C3%A9ro_-_Apr%C3%A8s-midi_du_14_juillet.JPG"]

### covers/cover_italy.jpg
- jpeg_quality：80
- qa_notes：Full image and central 40% crop visually reviewed; no prohibited elements detected. Primary focal subject retained; surrounding continuous mountain/coast landscape naturally extends past crop edges.
- regeneration_notes：[]
- reference_urls：["https://www.22places.com/cinque-terre-travel-guide/"]

### covers/cover_spain.jpg
- jpeg_quality：76
- qa_notes：Full image and central 40% crop visually reviewed; no prohibited elements detected.
- regeneration_notes：["Two text-prompt regenerations plus one image_gen edit: palace complex too wide; final zoomed-out scene keeps main palace complex within central40%."]
- reference_urls：["https://commons.wikimedia.org/wiki/File:Alhambra_evening_panorama_Mirador_San_Nicolas_sRGB-1.jpg"]

### covers/cover_germany.jpg
- jpeg_quality：80
- qa_notes：Full image and central 40% crop visually inspected; main subject intact; no visible prohibited text/logos/flags/faces. Vertical margins also checked for central 16:9 crop. Named landmark silhouette compared with web photo reference; AI scene is not a survey-accurate location record.
- regeneration_notes：[]
- reference_url：https://www.getyourguide.com/fussen-l2236/from-hohenschwangau-tour-to-neuschwanstein-castle-t188619/
- composition_notes：Original scene preserved; added distant centered framing for narrow crop. Main landmark/peak/focal facade is intact in central 40%; contextual landscape may extend beyond crop.

### covers/cover_switzerland.jpg
- jpeg_quality：80
- qa_notes：Full image and central 40% crop visually inspected; main subject intact; no visible prohibited text/logos/flags/faces. Vertical margins also checked for central 16:9 crop. Named landmark silhouette compared with web photo reference; AI scene is not a survey-accurate location record.
- regeneration_notes：[]
- reference_url：https://commons.wikimedia.org/wiki/File:Matterhorn_Riffelsee_2005-06-11_crop.jpg
- composition_notes：Original scene preserved; added distant centered framing for narrow crop. Main landmark/peak/focal facade is intact in central 40%; contextual landscape may extend beyond crop.

### covers/cover_iceland.jpg
- jpeg_quality：80
- qa_notes：Full image and central 40% crop visually inspected; main subject intact; no visible prohibited text/logos/flags/faces. Vertical margins also checked for central 16:9 crop. Named landmark silhouette compared with web photo reference; AI scene is not a survey-accurate location record.
- regeneration_notes：["Regenerated once: original waterfall partly clipped by center-40% crop. Final farther viewpoint centers waterfall beneath mountain."]
- reference_url：https://www.gocarrental.is/nature/mountains/kirkjufell/
- composition_notes：Original scene preserved; added distant centered framing for narrow crop. Main landmark/peak/focal facade is intact in central 40%; contextual landscape may extend beyond crop.

### covers/cover_europe.jpg
- jpeg_quality：76
- qa_notes：Full image and central 40% crop visually inspected; main subject intact; no visible prohibited text/logos/flags/faces. Vertical margins also checked for central 16:9 crop. Named landmark silhouette compared with web photo reference; AI scene is not a survey-accurate location record.
- regeneration_notes：[]
- reference_url：null
- composition_notes：Original scene preserved; added distant centered framing for narrow crop. Main landmark/peak/focal facade is intact in central 40%; contextual landscape may extend beyond crop.

### covers/cover_australia.jpg
- jpeg_quality：80
- qa_notes：Full image and central 40% crop visually inspected; main subject intact; no visible prohibited text/logos/flags/faces. Vertical margins also checked for central 16:9 crop. Named landmark silhouette compared with web photo reference; AI scene is not a survey-accurate location record.
- regeneration_notes：["Regenerated once to remove tiny flag atop bridge and reduce subject spread.", "Then imagegen zoom-out edit because full landmark pair still exceeded central 40%; final pair intact."]
- reference_url：https://unsplash.com/photos/sydney-opera-house-under-blue-sky-during-daytime-9fakAijWnHM
- composition_notes：Original scene preserved; added distant centered framing for narrow crop. Main landmark/peak/focal facade is intact in central 40%; contextual landscape may extend beyond crop.

### covers/cover_newzealand.jpg
- jpeg_quality：80
- qa_notes：Full image and central 40% crop visually inspected; main subject intact; no visible prohibited text/logos/flags/faces. Vertical margins also checked for central 16:9 crop. Named landmark silhouette compared with web photo reference; AI scene is not a survey-accurate location record.
- regeneration_notes：[]
- reference_url：https://www.luxetours.co.nz/what-is-so-special-about-milford-sound
- composition_notes：Original scene preserved; added distant centered framing for narrow crop. Main landmark/peak/focal facade is intact in central 40%; contextual landscape may extend beyond crop.

### covers/cover_dubai.jpg
- jpeg_quality：80
- qa_notes：Full image and central 40% crop visually inspected; main subject intact; no visible prohibited text/logos/flags/faces. Vertical margins also checked for central 16:9 crop. Named landmark silhouette compared with web photo reference; AI scene is not a survey-accurate location record.
- regeneration_notes：["Imagegen zoom-out edit: initial spire too close to top and clipped in central 16:9 crop; final spire begins about y=190."]
- reference_url：https://prod.mediaoffice.ae/en/news/2025/february/09-02/dubai-welcomes-1872-million-international-visitors-in-2024-and-up-9-percent-year-on-year
- composition_notes：Original scene preserved; added distant centered framing for narrow crop. Main landmark/peak/focal facade is intact in central 40%; contextual landscape may extend beyond crop.

### covers/cover_turkey.jpg
- jpeg_quality：80
- qa_notes：Full image and central 40% crop visually inspected; main subject intact; no visible prohibited text/logos/flags/faces. Vertical margins also checked for central 16:9 crop. Named landmark silhouette compared with web photo reference; AI scene is not a survey-accurate location record.
- regeneration_notes：[]
- reference_url：https://commons.wikimedia.org/wiki/File:Peri-Bacalar%C4%B1-Resimleri.jpg
- composition_notes：Original scene preserved; added distant centered framing for narrow crop. Main landmark/peak/focal facade is intact in central 40%; contextual landscape may extend beyond crop.

### covers/cover_newyork.jpg
- jpeg_quality：80
- qa_notes：Full image and central 40% crop visually inspected; main subject intact; no visible prohibited text/logos/flags/faces. Vertical margins also checked for central 16:9 crop. Named landmark silhouette compared with web photo reference; AI scene is not a survey-accurate location record.
- regeneration_notes：[]
- reference_url：https://www.royalcoachman.com/blog/all-about-lady-liberty-the-statue-of-liberty/
- composition_notes：Original scene preserved; added distant centered framing for narrow crop. Main landmark/peak/focal facade is intact in central 40%; contextual landscape may extend beyond crop.

### covers/cover_sanfrancisco.jpg
- jpeg_quality：80
- qa_notes：Full image and central 40% crop visually inspected; main subject intact; no visible prohibited text/logos/flags/faces. Vertical margins also checked for central 16:9 crop. Named landmark silhouette compared with web photo reference; AI scene is not a survey-accurate location record.
- regeneration_notes：[]
- reference_url：https://commons.wikimedia.org/wiki/File:The_Bridge_(August_2013).jpg
- composition_notes：Original scene preserved; added distant centered framing for narrow crop. Main landmark/peak/focal facade is intact in central 40%; contextual landscape may extend beyond crop.

### covers/cover_lasvegas.jpg
- regeneration_notes：Two reruns for distant central framing and eliminating signage-like marks.
- qa_notes：Center40% retains Bellagio lake, Paris replica tower and High Roller as recognizable central cluster; wider Strip extends beyond crop as context. No visible lettering/logos/faces/flags.
- jpeg_quality：64
- reference_url：https://flymaverick.com/resources-lv/how-long-is-the-las-vegas-strip

### covers/cover_chicago.jpg
- qa_notes：Full-frame inspected: no visible text/logos/flags/faces. Central river and complete primary bascule bridge span preserved in middle 40%; peripheral skyline is context. Compared Chicago River reference photos.
- jpeg_quality：70
- reference_url：https://www.chicago-tickets.com/shoreline-cruises/

### covers/cover_tokyo.jpg
- regeneration_notes：One regeneration for 16:9 antenna headroom, followed by three edit attempts to eliminate rooftop signage. First two edits left sign remnants; final edit replaced upper facade with plain glass and neutral windows.
- qa_notes：Final full image and enlarged building detail checked: sign removed, tower and framing retained. Surrounding building facade simplified. Central40% and16:9 safe.
- jpeg_quality：80
- edit_prompt：Edit this Tokyo Tower photograph minimally. Remove the small red-white rectangular illuminated sign at pixel x1274–1295,y454–473 near the top of the tall black building to the right, replacing it with ordinary dark glass facade and neutral window lights matching nearby windows. Also eliminate any other letter-like illuminated signage, replacing with plain blank panels. Preserve all architecture, Tokyo Tower structure, entire skyline, framing, antenna position, sky and color unchanged. No added text, logos or signs. Output 1536x1024.
- edit_prompts：["Edit this Tokyo Tower photograph minimally. Remove the small red-white rectangular illuminated sign at pixel x1274–1295,y454–473 near the top of the tall black building to the right, replacing it with ordinary dark glass facade and neutral window lights matching nearby windows. Also eliminate any other letter-like illuminated signage, replacing with plain blank panels. Preserve all architecture, Tokyo Tower structure, entire skyline, framing, antenna position, sky and color unchanged. No added text, logos or signs. Output 1536x1024.", "Remove the red illuminated rectangular rooftop advertisement on the large black rectangular skyscraper at 83% across and45% down this image. The red-white rectangular panel is on that building's UPPER RIGHT CORNER. Delete the entire red rectangle and every character inside it; replace that area with unlit black wall. This is the only requested change. Do NOT preserve that sign. No red panel may remain. Keep red aircraft warning point lights on roof. Keep Tokyo Tower, camera framing, skyline geometry, illumination and other image pixels unchanged. Photorealistic 1536x1024.", "Replace the ENTIRE UPPER HALF of the black office skyscraper at 83% of image width (right of Tokyo Tower, building extends from y450 to690) with a simple completely plain unlit dark glass rectangular office facade. Remove ALL red rectangles, plaques, lettering and advertising from this building. Its top half must be plain dark glass, with only small evenly spaced neutral yellow window lights and NO red patches anywhere. Keep building outer shape and size. Preserve all other scene content and Tokyo Tower, camera, crop, illumination. 1536x1024."]
- reference_url：https://en.tokyotower.co.jp/

### covers/cover_fuji.jpg
- regeneration_notes：Two reruns: first pagoda outside center40%; second lower roof obscured and unwanted background lake. Third generation still had four roofs; precise edit added the fifth roof tier.
- qa_notes：Five-roof Chureito pagoda and Fuji snow cap inspected versus real photo references. Central40% checked.
- jpeg_quality：78
- edit_prompt：Edit this travel photograph only to correct Chureito Pagoda. It currently wrongly has FOUR roof tiers. Real Chureito Pagoda has FIVE roof tiers. Add one additional red story and its green-grey tiled roof between the existing lowest roof and the stone base, making exactly FIVE clearly separated horizontal pagoda roofs. Keep the spire, Fuji, cherry blossoms, sky, camera angle and composition unchanged. Keep entire corrected pagoda inside central40% frame. No text or logos. Photorealistic correct five-story Chureito Pagoda. Output1536x1024.
- reference_url：https://matcha-jp.com/cn/6352

### covers/cover_shrine.jpg
- qa_notes：Full image and middle 40% crop visually inspected; landmark intact, no visible text/logos/flags/recognizable faces. Landmark silhouette checked against real photo references.
- jpeg_quality：80
- reference_url：https://4travel.jp/travelogue/11828494

### covers/cover_castle.jpg
- qa_notes：Himeji main keep and adjoining keeps intact in central crop; peripheral garden is illustrative context. Compared real Himeji reference photography. No visible text/logos/flags/faces.
- jpeg_quality：72
- reference_url：https://en.japantravel.com/hyogo

### covers/cover_nationalpark.jpg
- regeneration_notes：One rerun to bring El Capitan and Bridalveil into central40%.
- qa_notes：El Capitan main granite face, distant Half Dome and Bridalveil Fall retained in center40%; valley outskirts are peripheral context. Compared actual Tunnel View reference photos.
- jpeg_quality：76
- reference_url：https://www.yosemitethisyear.com/discover-yosemites-icons

### covers/cover_snowmountain.jpg
- qa_notes：Central main summit intact in middle40%; peripheral range continues beyond crop as landscape context. No buildings or forbidden elements.
- jpeg_quality：80
- reference_url：Generic landscape; no named landmark

### covers/cover_island.jpg
- qa_notes：Complete main island retained within center40%; wider peripheral reef is cropped. No buildings, people, lettering or logos.
- jpeg_quality：80
- reference_url：Generic landscape; no named landmark

### covers/cover_beach.jpg
- qa_notes：Full and central40% crop inspected; complete umbrella retained; no prohibited elements.
- regeneration_notes：None

### covers/cover_themepark.jpg
- qa_notes：Full and central40% crop inspected: complete wheel retained; no prohibited elements.
- regeneration_notes：None

### covers/cover_heritage.jpg
- qa_notes：Full and central40% crop inspected; temple complete. Compared eight facade Doric columns and ruined entablature/pediment to real west-facade photo at https://www.musee-orsay.fr/fr/oeuvres/parthenon-la-facade-occidentale-111761 ; AI depiction is not an archaeological survey.
- regeneration_notes：None

### covers/cover_food.jpg
- qa_notes：Full and center40% crop inspected; complete primary dish retained, no people or lettering.
- regeneration_notes：Regenerated once: first plate exceeded middle40% width. Wider framing retained detailed central dish and market context.
- content_adjustments：Single complete primary dish; empty unlettered stalls preserve food and lantern atmosphere without faces/signage.

### covers/cover_ski.jpg
- qa_notes：Full and center40% crop inspected; tiny rear skier retained, landscape dominant, no face/branding.
- regeneration_notes：None

### covers/cover_roadtrip.jpg
- qa_notes：Full and center40% inspected: complete car and recognizable coastal road retained; continuous roadway/scenery naturally extend outside crop. JPEG Q76 to meet size limit.
- regeneration_notes：None

### covers/cover_cruise.jpg
- qa_notes：Full and center40% inspected: complete unbranded ship retained; no prohibited elements. JPEG Q78 for size.
- regeneration_notes：None

### covers/cover_place.jpg
- qa_notes：Full and center40% inspected: all four objects complete, blank booklet/map/camera; enlarged compass inspected as plain tick marks without letters/numerals. JPEG Q78.
- regeneration_notes：Three rejected versions: first suspected map-edge scale numerals and marginal crop; second camera lens lettering; targeted imagegen edit retained lettering. Final fresh generation face-down camera removes lens engraving risk.
- edit_prompt_used：Edit this travel flat-lay photograph only to remove the tiny white lens lettering from the camera lower lens ring. Replace every letter/number on the lens ring with smooth plain black metal matching surrounding lens finish. Preserve everything else exactly: whole composition, unlettered paper map, blank passport, compass, wood, lighting, 1536x1024 landscape. No text, no logos, no numbers anywhere.
- content_adjustments：Unlettered map, blank passport cover and compass tick-only dial to obey no-text; film camera face-down with plain rear panel to avoid lens engravings.

## 最終視覺複核

# 47 張封面獨立目視 QA

檢查日期：2026-10-25。檢查對象：`travel-covers-output/covers/` 最終 JPEG。

## 結論

- 47/47 已逐項目視；本輪沒有尚未解決的明確必修項。
- 檔名集合與原始 `cover_list.json` 完全相符；47 張皆 JPEG、1536×1024、3:2，檔案皆小於 350,000 bytes。
- 在本輪檢視尺度內，最終版未發現明顯文字、Logo、浮水印、國旗、近距離可辨人臉或插畫／3D 風格。此敘述是目視結果，不是逐像素零缺陷保證。

## 方法及判定界線

- 已讀工作說明與五批 manifest；以全幅聯絡表、較大幅聯絡表、中央 40% 窄裁切、中央 16:9 裁切審查；高風險或疑似缺陷圖片另外開啟原尺寸或局部放大。
- 1536×1024 的中央 40% 約為 x=461–1075；中央 16:9 為 y=80–944。部分後期複驗同時裁切這兩區，採比單獨裁切更嚴格的交集。
- 單一主塔、建築、船、器物須保持完整；連續山稜、海岸、街區、背景樹群或配景可自然延伸，不把所有邊緣景物都算作主體裁斷。
- 地標審查限於主要外型及明顯畸形；本次獨立 QA 並未逐張與實景照片作精密建築或地理校對，不能據此宣稱建築測繪、樓層細節、周邊樓群或拍攝位置完全準確。
- 整組為攝影取向且多採暖光／藍調；白天、黃昏、夜景依原 prompt 有合理差異。深綠遮罩的色值、透明度與 App 實際版面未提供，因此尚未驗證實機疊字對比。

## 已確認修正

- Dubai、Tokyo、Malaysia：原版尖頂接近或超出中央 16:9 上界；最終版已保留足夠上方空間。
- Spain：原主要宮殿群太寬；最終遠景版完整落入中央安全區。
- Place：中間版本鏡頭有白色字樣；最終改成無字相機背面，地圖／護照亦無明顯文字。
- Tokyo：構圖修正版右方大樓有紅白招牌樣標識；最終已改為無字深色窗格並放大複驗。
- Fuji：最終版已確認五層屋簷。重生歷程詳見各批紀錄，這裡不聲稱涵蓋生成者的所有嘗試。

## 逐項結果

| 檔名 | 本輪結果 | 補充 |
|---|---|---|
| cover_travel.jpg | 通過目視 QA | 機翼延伸到全幅下緣，屬機窗視角的連續構圖。 |
| cover_taiwan.jpg | 通過目視 QA | 未見本輪檢查範圍內的明確必修缺陷。 |
| cover_japan.jpg | 通過目視 QA | 未見本輪檢查範圍內的明確必修缺陷。 |
| cover_korea.jpg | 通過目視 QA | 未見本輪檢查範圍內的明確必修缺陷。 |
| cover_china.jpg | 通過目視 QA | 未見本輪檢查範圍內的明確必修缺陷。 |
| cover_hongkong.jpg | 通過目視 QA | 未見本輪檢查範圍內的明確必修缺陷。 |
| cover_macau.jpg | 通過目視 QA | 未見本輪檢查範圍內的明確必修缺陷。 |
| cover_thailand.jpg | 通過目視 QA | 未見本輪檢查範圍內的明確必修缺陷。 |
| cover_vietnam.jpg | 通過目視 QA | 未見本輪檢查範圍內的明確必修缺陷。 |
| cover_singapore.jpg | 通過目視 QA | 中央主超級樹完整；側樹與背景城市延伸出窄裁切。 |
| cover_malaysia.jpg | 通過目視 QA | 已複驗雙塔尖頂留白的最終版。 |
| cover_indonesia.jpg | 通過目視 QA | 未見本輪檢查範圍內的明確必修缺陷。 |
| cover_philippines.jpg | 通過目視 QA | 未見本輪檢查範圍內的明確必修缺陷。 |
| cover_usa.jpg | 通過目視 QA | 未見本輪檢查範圍內的明確必修缺陷。 |
| cover_canada.jpg | 通過目視 QA | 未見本輪檢查範圍內的明確必修缺陷。 |
| cover_mexico.jpg | 通過目視 QA | 未見本輪檢查範圍內的明確必修缺陷。 |
| cover_uk.jpg | 通過目視 QA | 未見本輪檢查範圍內的明確必修缺陷。 |
| cover_france.jpg | 通過目視 QA | 未見本輪檢查範圍內的明確必修缺陷。 |
| cover_italy.jpg | 通過目視 QA | 未見本輪檢查範圍內的明確必修缺陷。 |
| cover_spain.jpg | 通過目視 QA | 已複驗拉遠構圖；主要宮殿群完整保留。 |
| cover_germany.jpg | 通過目視 QA | 未見本輪檢查範圍內的明確必修缺陷。 |
| cover_switzerland.jpg | 通過目視 QA | 未見本輪檢查範圍內的明確必修缺陷。 |
| cover_iceland.jpg | 通過目視 QA | 未見本輪檢查範圍內的明確必修缺陷。 |
| cover_europe.jpg | 通過目視 QA | 未見本輪檢查範圍內的明確必修缺陷。 |
| cover_australia.jpg | 通過目視 QA | 未見本輪檢查範圍內的明確必修缺陷。 |
| cover_newzealand.jpg | 通過目視 QA | 未見本輪檢查範圍內的明確必修缺陷。 |
| cover_dubai.jpg | 通過目視 QA | 已複驗增加塔尖上方留白的最終版。 |
| cover_turkey.jpg | 通過目視 QA | 未見本輪檢查範圍內的明確必修缺陷。 |
| cover_newyork.jpg | 通過目視 QA | 未見本輪檢查範圍內的明確必修缺陷。 |
| cover_sanfrancisco.jpg | 通過目視 QA | 雙橋塔與主跨保留；橋端原有霧遮，不是裁切損失。 |
| cover_lasvegas.jpg | 通過目視 QA | 夜景核心燈光清晰；遮罩效果需由 App 另測。 |
| cover_chicago.jpg | 通過目視 QA | 未見本輪檢查範圍內的明確必修缺陷。 |
| cover_tokyo.jpg | 通過目視 QA | 已複驗上方留白及移除右方大樓紅白招牌的最終版。 |
| cover_fuji.jpg | 通過目視 QA | 最終版可見五層屋簷；塔尖、塔身、基座完整保留。 |
| cover_shrine.jpg | 通過目視 QA | 未見本輪檢查範圍內的明確必修缺陷。 |
| cover_castle.jpg | 通過目視 QA | 未見本輪檢查範圍內的明確必修缺陷。 |
| cover_nationalpark.jpg | 通過目視 QA | 山谷連續地景；中央可見主要岩壁、半圓頂及瀑布。 |
| cover_snowmountain.jpg | 通過目視 QA | 未見本輪檢查範圍內的明確必修缺陷。 |
| cover_island.jpg | 通過目視 QA | 未見本輪檢查範圍內的明確必修缺陷。 |
| cover_beach.jpg | 通過目視 QA | 未見本輪檢查範圍內的明確必修缺陷。 |
| cover_themepark.jpg | 通過目視 QA | 未見本輪檢查範圍內的明確必修缺陷。 |
| cover_heritage.jpg | 通過目視 QA | 未見本輪檢查範圍內的明確必修缺陷。 |
| cover_food.jpg | 通過目視 QA | 未見本輪檢查範圍內的明確必修缺陷。 |
| cover_ski.jpg | 通過目視 QA | 未見本輪檢查範圍內的明確必修缺陷。 |
| cover_roadtrip.jpg | 通過目視 QA | 未見本輪檢查範圍內的明確必修缺陷。 |
| cover_cruise.jpg | 通過目視 QA | 未見本輪檢查範圍內的明確必修缺陷。 |
| cover_place.jpg | 通過目視 QA | 已複驗相機背面版；未見鏡頭刻字、地圖字或護照字。 |


## 注意與 App 裁切建議

尺寸、檔名、格式及檔案大小已由程式驗證；這些數值檢查不能自動證明地標結構、無字樣或主體完整落在中央 40%。
窄條裁切會截掉延伸的天際線、山脈、橋梁或街道；應在 App 實際顯示尺寸再確認主要辨識主體。
AI 影像可能簡化建築細節、重排遠景或產生微小偽字；若作精確地理或文化介紹，建議再核對實地照片，必要時重生。
白字與深綠遮罩的可讀性仍取決於 App 的透明度與文字位置，建議上線前以實際介面複核。
