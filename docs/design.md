# 首頁視覺（已確認）

## 畫面

| 裝置 | 首頁 | 選取嘉義縣 |
|---|---|---|
| 桌機 | [1440 × 900](screens/1440.png) | [選取](screens/selected-1440.png) |
| 橫式平板 | [1024 × 768](screens/1024.png) | [選取](screens/selected-1024.png) |
| 直式平板 | [768 × 1024](screens/768.png) | [選取](screens/selected-768.png) |
| 手機 | [390 × 844](screens/390.png) | [選取](screens/selected-390.png) |
| 小手機 | [320 × 568](screens/320.png) | [選取](screens/selected-320.png) |

畫面由海面、雙層浪花、沙岸、行政區、紋理、山林與田園、七個可選物件、引線、熊寶與介面組合。島嶼北朝上，桌機中心在畫面寬度 53%。地標示意所在縣市，不代表精確位置或大小。手機保留海上放大框，用底欄切換地圖、清單及護照。直式平板選取時左下角讓給面板。

## 元件與狀態

- src/styles/home.css 的色彩變數使用紙色 #FFFCF2、深咖啡 #392B28、焦點 #174489、行動橘 #FF9548。海面底 #72D5FF，林地以多種黃綠、翠綠交錯。
- 系統繁中黑體，內文 18px、標題 30px、主要按鈕 22px。操作按鈕至少 48px，按壓 140ms 下沉 2px，面板進場 320ms。熊寶、鯨魚和熱氣球微動，依系統偏好或設定停止。
- 初訪顯示縣市底色，滑過或聚焦顯示地名和輪廓，選取為橘色。放大後可捲動、用手指或滑鼠拖移，點地名即可選取。點空白、關閉、Esc 可還原。鍵盤 Tab 移動，Enter 或空白鍵選取。小範圍可用清單的大按鈕替代。
- Dialog 使用原生對話框。Listen 僅在點選後呼叫本機 zh-TW，無相容語音時保留文字。音效用 Web Audio 即時合成。
- 「出發」進入所選縣市的場景。選取卡顯示進度文字，護照數字依已取得的不同印章更新。
- 縣市代碼與摘要在 src/content/counties.ts，地圖合成及座標在 src/features/map/Island.tsx。獨立透明圖檔可逐一替換。導覽問題為遊戲邀請，非正式景點解說。

## 三地繪本場景

| 場景 | 桌機 | 手機 | 小遊戲 |
|---|---|---|---|
| 嘉義縣 | [森林鐵道](screens/chiayi-county-1440.webp) | [景點卡](screens/chiayi-county-390.webp) | [森林拼圖](screens/chiayi-county-390-game.webp) |
| 臺北市 | [城市天際線](screens/taipei-1440.webp) | [景點卡](screens/taipei-390.webp) | [天際飛鏢](screens/taipei-390-game.webp) |
| 屏東縣 | [海岸](screens/pingtung-1440.webp) | [景點卡](screens/pingtung-390.webp) | [海洋三消](screens/pingtung-390-game.webp) |

遠景、中景和近景在全景插畫內構圖，另疊加蒸汽、海龜、海鳥、景點按鈕和任務條。手機一次顯示一張景點卡，可左右滑動或按箭頭翻頁，點開故事才會計入探索進度。點縣市名稱上的「看全景」可顯示完整插畫，不疊加景點標籤。關閉後保留原有捲動位置與探索進度。點地標或「看清單」開啟探索卡，已讀地點改為勾選標示。「野餐籃」可收藏及重讀美食。注音預設開啟，可在卡片內切換。各地的進度及印章接入首頁、旅行護照和全島成就。

## Phase 3　旅行護照與設定

畫面採用獨立測試瀏覽器的示範紀錄，沒有替使用者取得任何印章。手機版上下滑動同一張內頁，桌機版以書脊區分左右兩頁。藍綠縫線封面、奶油色內頁及橘色頁籤沿用首頁用色。

| 功能 | 桌機 | 手機 |
|---|---|---|
| 旅行護照 | [印章頁](screens/passport1440.webp) | [印章頁](screens/passport390.webp) |
| 收藏圖鑑 | [景點](screens/album1440.webp) | [景點](screens/album390.webp) |
| 成就系統 | [徽章](screens/badges1440.webp) | [徽章](screens/badges390.webp) |
| 設定 | [聲音與注音](screens/settings1440.webp) | [聲音與注音](screens/settings390.webp) |

未造訪縣市顯示淡色代表物，點選可出發。造訪後顯示「探索中」或「已蓋章」。探索卡和圖鑑共用注音與語音控制。徽章頁分別顯示第一枚、五枚、澎湖金門連江、二十二枚的進度。全數完成後可回看環島紀念證書。

## Phase 4　全島探索

每個縣市包含五個景點。以下 19 張全景採前後兩排的配置，讓小朋友在同一幅繪本裡尋找五個地標。探索卡、景點清單與護照從同一張全景依各景點的中心取景，減少重複下載。[插畫製作紀錄](scene-prompts.md)列出風格參考與構圖提示。

每個縣市有兩關，點「重來」只重置目前這關。手動瞄準和慢慢找適合想自己控制節奏的小朋友。開啟減少動態會自動採用這兩個選項。遊戲不倒數、不扣分。

以下為 Chromium 實際操作時的截圖。點選縣市可在本機進入場景。

|縣市|桌機|手機|任務|
|---|---|---|---|
|[新北市](http://127.0.0.1:5173/#/county/new-taipei)|[全景](screens/new-taipei-1440.webp)|[探索](screens/new-taipei-390.webp)|[山城拼圖](screens/new-taipei-390-game.webp)|
|[基隆市](http://127.0.0.1:5173/#/county/keelung)|[全景](screens/keelung-1440.webp)|[探索](screens/keelung-390.webp)|[漁港套圈](screens/keelung-390-game.webp)|
|[桃園市](http://127.0.0.1:5173/#/county/taoyuan)|[全景](screens/taoyuan-1440.webp)|[探索](screens/taoyuan-390.webp)|[飛行飛鏢](screens/taoyuan-390-game.webp)|
|[新竹市](http://127.0.0.1:5173/#/county/hsinchu-city)|[全景](screens/hsinchu-city-1440.webp)|[探索](screens/hsinchu-city-390.webp)|[彩窗三消](screens/hsinchu-city-390-game.webp)|
|[新竹縣](http://127.0.0.1:5173/#/county/hsinchu-county)|[全景](screens/hsinchu-county-1440.webp)|[探索](screens/hsinchu-county-390.webp)|[茶園套圈](screens/hsinchu-county-390-game.webp)|
|[苗栗縣](http://127.0.0.1:5173/#/county/miaoli)|[全景](screens/miaoli-1440.webp)|[探索](screens/miaoli-390.webp)|[草莓冒冒](screens/miaoli-390-game.webp)|
|[臺中市](http://127.0.0.1:5173/#/county/taichung)|[全景](screens/taichung-1440.webp)|[探索](screens/taichung-390.webp)|[珍奶三消](screens/taichung-390-game.webp)|
|[彰化縣](http://127.0.0.1:5173/#/county/changhua)|[全景](screens/changhua-1440.webp)|[探索](screens/changhua-390.webp)|[鐵道拼圖](screens/changhua-390-game.webp)|
|[南投縣](http://127.0.0.1:5173/#/county/nantou)|[全景](screens/nantou-1440.webp)|[探索](screens/nantou-390.webp)|[羊咩躲貓](screens/nantou-390-game.webp)|
|[雲林縣](http://127.0.0.1:5173/#/county/yunlin)|[全景](screens/yunlin-1440.webp)|[探索](screens/yunlin-390.webp)|[戲偶套圈](screens/yunlin-390-game.webp)|
|[嘉義市](http://127.0.0.1:5173/#/county/chiayi-city)|[全景](screens/chiayi-city-1440.webp)|[探索](screens/chiayi-city-390.webp)|[美食三消](screens/chiayi-city-390-game.webp)|
|[臺南市](http://127.0.0.1:5173/#/county/tainan)|[全景](screens/tainan-1440.webp)|[探索](screens/tainan-390.webp)|[古都拼圖](screens/tainan-390-game.webp)|
|[高雄市](http://127.0.0.1:5173/#/county/kaohsiung)|[全景](screens/kaohsiung-1440.webp)|[探索](screens/kaohsiung-390.webp)|[港都飛鏢](screens/kaohsiung-390-game.webp)|
|[宜蘭縣](http://127.0.0.1:5173/#/county/yilan)|[全景](screens/yilan-1440.webp)|[探索](screens/yilan-390.webp)|[蔥田快手](screens/yilan-390-game.webp)|
|[花蓮縣](http://127.0.0.1:5173/#/county/hualien)|[全景](screens/hualien-1440.webp)|[探索](screens/hualien-390.webp)|[鯨魚冒冒](screens/hualien-390-game.webp)|
|[臺東縣](http://127.0.0.1:5173/#/county/taitung)|[全景](screens/taitung-1440.webp)|[探索](screens/taitung-390.webp)|[氣球飛鏢](screens/taitung-390-game.webp)|
|[澎湖縣](http://127.0.0.1:5173/#/county/penghu)|[全景](screens/penghu-1440.webp)|[探索](screens/penghu-390.webp)|[石滬拼圖](screens/penghu-390-game.webp)|
|[金門縣](http://127.0.0.1:5173/#/county/kinmen)|[全景](screens/kinmen-1440.webp)|[探索](screens/kinmen-390.webp)|[風獅套圈](screens/kinmen-390-game.webp)|
|[連江縣](http://127.0.0.1:5173/#/county/lienchiang)|[全景](screens/lienchiang-1440.webp)|[探索](screens/lienchiang-390.webp)|[海浪三消](screens/lienchiang-390-game.webp)|
