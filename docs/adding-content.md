# 增加導覽及任務

1. 在 `src/content/counties.ts` 確認縣市 ID。保留既有縣市、景點和物產 ID，避免舊護照失去對應項目。
2. 在 `src/content/trips.ts` 將新項目的短英文 ID 加入 places 或 foods。同步更新 `src/content/guides/縣市ID.ts`。用繁體中文撰寫適合小朋友的短故事，逐則查核，填入原始 HTTPS 來源，在 [來源紀錄](sources.md) 記下日期及素材使用權，再執行 `npm run sources`。
3. 景點填入全景中的 x、y 百分比及短標題 short。用實際畫面確認旗子與照片裁切，旗子通常在中心點下方 10 個百分點。物產的 image 填入 `public/media/scenes` 內不含副檔名的 WebP 檔名。保持透明邊緣，使用相同光線和黏土風格。
4. 在 `src/content/reading.json` 補齊漢字，遇到破音字在 Ruby.tsx 增加詞組規則。用探索卡及圖鑑的喇叭檢查本機國語發音，朗讀原文不含注音。
5. 新增玩法時，將任務資料放入 tasks.ts，判定函式放入 domain/play.ts，於 Adventures.tsx 接入操作畫面。只在達成目標時呼叫 win。提供鍵盤、觸控、提示及重來，不直接修改護照。三個原始場景的遊戲在 Games.tsx。
6. 更新 tests/island-tour.spec.ts 的通關操作，執行 README 的檢查指令。調整預期數量時保留最低內容驗證。重建截圖時讓本機站在 5173 埠提供服務，執行 `npm run screens:scenes`，檢查手機、平板和桌機，並重新整理深連結確認存檔。
