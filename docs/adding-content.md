# 增加導覽及任務

1. 在 `src/content/counties.ts` 確認縣市 ID。保留既有縣市、景點和物產 ID，避免舊護照失去對應項目。
2. 在 `src/content/trips.ts` 將新項目的短英文 ID 加入 places 或 foods。同步更新 `src/content/guides/縣市ID.ts`。用繁體中文撰寫適合小朋友的短故事，逐則查核，填入原始 HTTPS 來源，在 [來源紀錄](sources.md) 記下日期及素材使用權，再執行 `npm run sources`。
3. 每縣市固定五個景點。景點填入全景中的 x、y 百分比及短標題 short。在探索卡、清單和圖鑑確認 SpotArt 的取景，並檢查場景上的旗子，以 labelY 指定標籤的垂直百分比，優先選擇主體下方的空地。若標籤位在主體上方，箭頭會自動轉向。調整標籤時不需移動取景中心。物產的 image 填入 `public/media/scenes` 內不含副檔名的 WebP 檔名。保持透明邊緣，使用相同光線和黏土風格。
4. 在 `src/content/reading.json` 補齊漢字，遇到破音字在 Ruby.tsx 增加詞組規則。用探索卡及圖鑑的喇叭檢查本機國語發音，朗讀原文不含注音。
5. 在 `src/content/trips.ts` 設定遊戲名稱 game 與玩法 mode，並同步地圖邀請詞。玩法判定在 `src/domain/arcade.ts`，兩關目標與互動在 `src/features/county/Games.tsx`，投擲操作在同目錄的 Aim.tsx。換用新圖案時補上對應的無障礙名稱。兩關都達標才呼叫 complete，並保留鍵盤、觸控、提示、重來及減少動態操作。
6. 執行 tests/expanded.spec.ts 確認新舊進度、導覽與注音。更新 tests/arcade.ts 的通關操作，執行 README 的檢查指令。調整預期數量時保留最低內容驗證。重建截圖時讓本機站在 5173 埠提供服務，執行 `npm run screens:scenes`，檢查手機、平板和桌機，並重新整理深連結確認存檔。
