# 台灣探險趣｜程式實作提示詞

> 使用方式：在 UI 原型所在的專案根目錄，將本檔完整交給 Claude Code、Codex 或其他可操作專案的程式代理。可同時提供 UI 設計提示詞及確認過的截圖。沒有既有原型時，請依本檔建立完整專案。

## 你的任務與交付範圍

你是資深前端工程師，熟悉兒童互動教材、SVG 地圖、觸控遊戲、無障礙與 GitHub Pages。請直接建立或修改檔案、執行測試、修正錯誤，交付能在 GitHub Pages 發佈的靜態網站「台灣探險趣」。請使用繁體中文回報。只提供架構建議、示意碼、空白路由或待辦清單不算完成。

先讀取現有專案規則、README、設計文件、版本鎖檔、路由與資產，檢查本地未提交變更。保留已確認的 UI、色彩、間距、字型、動態與元件，不覆蓋無關修改。若有原型，直接替換模擬資料與事件，避免另建一套版面。新專案預設 npm；若既有工具鏈不同，沿用並同步調整下文指令與工作流程。

**成品目標**。4～10 歲兒童在電腦、平板或手機點台灣地圖，選縣市、聽故事、找景點、玩任務、收集印章。22 縣市都能完成，無帳號、無應用後端、免 API 金鑰。前三個精緻場景為臺北市、嘉義縣、屏東縣，其他縣市同樣要有實際內容。分階段執行，完成示範後繼續補齊全部縣市。

若無視覺稿，採用北朝上的台灣島、2.5D 黏土繪本插畫、海面 #72D5FF、山林 #91DC79、奶油紙張 #FFFCF2、橘色主按鈕 #FF9548、深咖啡字 #392B28。台灣黑熊「熊寶」胸前白 V、黃色背包。首頁直接顯示互動地圖。使用原創插畫與文字標籤，避免以 emoji、空框或隨機照片充當素材。

## 1. 技術與結構

- React、TypeScript strict、Vite、React Router 的 HashRouter、CSS Modules 或現有 CSS 架構。狀態先用 reducer + Context。遊戲運算與資料驗證寫成純函式，和渲染分開。優先用 SVG、DOM、CSS transform 與 Web Animations。需要大量精靈時才按需載入 PixiJS，保留等效 DOM 操作。
- 所有資料與媒體隨建置發佈。禁止依賴執行中的 Node 伺服器、SSR、伺服器重寫、外部地圖服務、雲端語音金鑰或遠端資料庫。使用 npm 鎖檔及專案指定的受支援 Node LTS 版本，將實測版本寫入 `.nvmrc`。
- 頁面及縣市內容依路由延遲載入，首屏只抓地圖、熊寶、基本介面與 22 筆摘要。勿在首頁下載所有縣市的圖檔與音訊。靜態 SVG 要清理 script、事件屬性及不必要的外部引用。
- 建議模組如下。現有專案若有等效結構可沿用。

```text
src/
  app/           router, providers, error boundary
  features/      map, county, discovery, games, passport, settings
  components/    BearGuide, AccessibleDialog, SpeakButton, RubyText
  content/       counties/index, counties/<id>, sources, map
  games/         registry, match, sequence, search, assemble, paint, control
  domain/        model, reducer, selectors, achievements
  services/      storage, audio, narration, assets
  styles/        tokens, responsive, motion
public/media/    map, counties, bear, stamps, sounds, narration
scripts/         prepare-map, validate-content, check-dist
tests/           unit, integration, e2e
docs/            design.md, sources.md, adding-content.md
.github/workflows/deploy.yml
```

## 2. 路由與狀態

| 路由 | 功能與驗收 |
|---|---|
| `#/` | 全島地圖，預設可選 22 縣市，附分區清單、縮放與回到全島 |
| `#/county/:id` | 縣市場景、熱區、野餐籃、導覽與任務條 |
| `#/county/:id/place/:placeId` | 可直連的探索卡，開啟有效景點才記一次發現 |
| `#/county/:id/game` | 專屬任務，支援重試、離開、完成後返回 |
| `#/passport` | 印章、收藏、徽章及全數完成紀念頁 |
| `#/settings` | 注音、語音、音效、音樂、減少動態及家長資訊 |

未知 ID 顯示可返回地圖的訊息，不寫入進度。從站內進入再返回要還原選取、縮放、捲動與焦點。直接開啟深層頁面時提供明確上層路由，避免單用 history.back() 把孩子帶離網站。允許瀏覽器上一頁及下一頁。切頁釋放計時器、音效及事件監聽器。

## 3. 地圖與內容製作

取用[內政部國土測繪中心的直轄市、縣市界線](https://data.gov.tw/dataset/7442)，核對當期授權、版本及欄位。於開發階段離線將 SHP 轉為適當投影的 SVG 或 TopoJSON，建立來源縣市代碼至下表 ID 的對照。使用保留共同邊界的拓撲簡化，保留多邊形、內洞及離島。把轉換腳本、來源日期、授權標示和可直接建置的處理結果納入專案，正常建置不依賴資料下載。若無法取用，優先使用專案內已授權圖資，缺乏可核實圖資時先讓 22 縣市清單完整可用，明列缺件，不捏造界線或宣稱地圖已驗收。

以 SVG viewBox 統一熱區與圖層座標。各縣市 path 或群組對應單一 ID，正確處理新北市環繞臺北市、嘉義縣環繞嘉義市等情況。小區域用海上引線標籤，外置按鈕不可擋住鄰縣。將澎湖、金門、馬祖分開放大並標明示意。地標按鈕、地圖和縣市清單共用 selectCounty(id)。裝飾層 pointer-events: none。滑動地圖時設位移門檻避免誤觸，保留瀏覽器原生放大與垂直捲動。

**最低內容量**。三個重點縣市各 5 個景點及 3 項美食或物產，其餘 19 縣市各至少 2 個景點及 1 項美食或物產。總計至少 53 個景點、28 項美食或物產、22 個主題任務與 22 枚不同印章。每縣市至少有一則自然、文化或在地生活小故事，可放在景點卡內。每個項目有獨立插畫或可辨識的場景細節、簡短導覽、可朗讀文字及來源。圖與音訊使用自製或合法授權素材。

| 重點縣市 | 五個景點 | 三項美食或物產 |
|---|---|---|
| 臺北市 | 台北 101、臺北市立動物園、貓空纜車、象山、士林夜市 | 牛肉麵、胡椒餅、蚵仔煎 |
| 嘉義縣 | 阿里山國家森林遊樂區、奮起湖老街、太平雲梯、故宮南院、東石漁人碼頭 | 高山茶、奮起湖便當、東石鮮蚵 |
| 屏東縣 | 墾丁國家公園、鵝鑾鼻燈塔、國立海洋生物博物館、小琉球、大鵬灣 | 萬巒豬腳、東港櫻花蝦、屏東可可 |

參考[交通部觀光署](https://www.taiwan.net.tw/)、地方政府、場館、國家公園及文化機構資料，逐一核對景點與故事。用自己的話重寫，避免複製官方介紹或假設圖片可以自由使用。記錄來源標題、原始網址、查核日期、適用項目、素材作者與授權。將文字查證與圖像使用權分開管理。無法驗證的敘述請替換為可查證的內容，不得虛構來源。對原住民族文化使用正確族名與合宜的說明，避免用單一符號代表所有族群。

### 縣市 ID、遊戲與印章對照

| 縣市與固定 ID | 場景主角 | 孩子動手做的事 | 印章圖案 |
|---|---|---|---|
| 臺北市 `taipei` | 台北 101、貓空纜車 | 依剪影高度從矮到高點選三棟樓，電梯升到觀景台 | 高樓 |
| 新北市 `new-taipei` | 平溪、九份山城 | 挑圖案裝飾紙天燈，再把它掛上故事牆 | 紙燈 |
| 基隆市 `keelung` | 海港、燈塔 | 對照船身符號，把三艘小船送到對應碼頭 | 小船 |
| 桃園市 `taoyuan` | 機場、埤塘 | 找出行李牌與目的地圖案相同的三件行李 | 飛機 |
| 新竹市 `hsinchu-city` | 風車、玻璃工藝 | 將三塊彩色玻璃拼進相同輪廓的窗格 | 彩窗 |
| 新竹縣 `hsinchu-county` | 內灣、客家擂茶 | 依圖示放入材料、研磨、沖泡，完成一碗擂茶 | 擂缽 |
| 苗栗縣 `miaoli` | 大湖草莓園 | 按果實形狀與成熟標記，找出三顆成熟草莓 | 草莓 |
| 臺中市 `taichung` | 高美濕地、茶飲店 | 依點單圖加入珍珠、茶與牛奶 | 茶杯 |
| 彰化縣 `changhua` | 扇形車庫 | 轉動轉車臺，對準軌道後讓車頭入庫 | 轉車臺 |
| 南投縣 `nantou` | 日月潭、清境草原 | 點掉綿羊身上三團鬆鬆的羊毛 | 綿羊 |
| 雲林縣 `yunlin` | 虎尾、布袋戲臺 | 跟著戲偶依序做出招手、點頭、鞠躬 | 戲偶 |
| 嘉義市 `chiayi-city` | 木造街屋、火雞肉飯 | 照圖依序盛飯、鋪肉、淋醬 | 飯碗 |
| 嘉義縣 `chiayi-county` | 阿里山森林鐵路 | 接好兩段缺軌，按下發車鈕讓列車穿過山林 | 紅色火車 |
| 臺南市 `tainan` | 井仔腳瓦盤鹽田 | 依序引海水、曬太陽、收鹽 | 鹽山 |
| 高雄市 `kaohsiung` | 港口、貨櫃碼頭 | 用吊車把三個貨櫃放到相同符號的位置 | 吊車 |
| 屏東縣 `pingtung` | 墾丁、小琉球海域 | 依剪影找到海龜、小丑魚與螃蟹，拍下觀察照 | 海龜 |
| 宜蘭縣 `yilan` | 三星蔥田 | 按順序種蔥、澆水、採收 | 青蔥 |
| 花蓮縣 `hualien` | 太平洋、海岸山景 | 從海面找出噴氣、水花和尾鰭，完成觀察紀錄 | 鯨尾 |
| 臺東縣 `taitung` | 鹿野高臺、熱氣球 | 點上下箭頭，讓熱氣球停在三個指定高度 | 熱氣球 |
| 澎湖縣 `penghu` | 七美雙心石滬 | 把三段石牆放在缺口，拼出雙心形狀 | 雙心石滬 |
| 金門縣 `kinmen` | 閩南聚落、風獅爺 | 選色並點三個封閉區域，完成風獅爺彩繪 | 風獅爺 |
| 連江縣 `lienchiang` | 馬祖石頭屋、藍眼淚 | 依波紋順序輕點三處海面，觀察藍光 | 發光浪花 |

以上是創作方向。上線前逐筆核對地名、縣市歸屬、生態及文化內容。遊戲情節可以想像，解說須符合事實。美食可介紹當地特色，避免未經證實的「唯一發源地」說法。

## 4. 資料模型與遊戲規則

建立明確型別與執行期驗證。下列是最低欄位示意，請補齊型別及實作。ID 在資料更新後保持不變。將導覽與遊戲資料從 JSX 分離。

```ts
type RubyToken = { text: string; zhuyin?: string }
type Copy = { text: string; ruby: RubyToken[]; audio?: string }
type Discovery = {
  id: string
  title: Copy
  story: Copy
  image: string
  alt: string
  sourceIds: string[]
}
type Place = Discovery & { x: number; y: number } // 0～1 的場景座標
type County = {
  id: CountyId
  name: Copy
  intro: Copy
  region: 'north' | 'central' | 'south' | 'east' | 'islands'
  scene: string
  stamp: string
  places: Place[]
  foods: Discovery[]
  game: GameConfig
}
type CountyProgress = {
  seenPlaceIds: string[]
  collectedFoodIds: string[]
  gameWon: boolean
  stampedAt?: string
}
```

CountyId 從明確的 22 筆常數表推導。GameConfig 採 discriminated union，依玩法設定目標、素材、合法操作、初始狀態、提示、通關判定與重試。建立依 type 對應元件的 registry。共享引擎可以節省程式碼，每地須保留上表的實際玩法及美術。

- 配對、排序、找物件、拼接、彩繪、方向控制六類皆提供點選與鍵盤操作。拖放為選配。支援 pointercancel、失焦、重試和重複點擊。只有玩家完成有效動作可過關，錯誤時提供圖形及語音提示，不扣分、不限時。
- 臺北市以畫面中三座明顯不同高度的剪影檢查排序，答對後升起電梯。嘉義縣依軌道端點與方向判定兩個缺口是否連通，未連通不得發車，發車後立刻記錄成功。屏東縣用剪影對應三個不同生物，找過的物件不能重複計數，觀察照由場景插畫組合，不要求相機權限。
- 金門縣風獅爺彩繪採封閉 SVG 區塊、穩定區域 ID、色票、復原及重設。三個不同區域有填色才完成。若已有兒童著色元件可直接重用。保留日後新增其他縣市著色圖的資料入口。
- 所有遊戲都有初始、操作中、需要提示、完成與重玩狀態。不可用「直接完成」按鈕跳過任務。展示動畫可跳過，減少動態時通關判定相同。

## 5. 進度、語音與兒童操作

### 集章規則

1. 每次開啟有效景點卡就記錄一次，以集合去重。收集美食不列入景點數。遊戲可先玩，通關後保留 gameWon。
2. 每次發現或通關後，在同一個狀態更新中檢查「當地不同景點至少 2 個，且已通關」。首次滿足時寫入 stampedAt 並顯示蓋章動畫。再次滿足時不重寫時間、不重複發獎。事件時間由呼叫端注入，reducer 保持純函式。
3. 進度條分開顯示「任務 1 / 2」及實際探索數，任務分子上限為 2。護照按縣市 ID 計算已蓋章數，總數固定 22。首次、5 枚、22 枚及澎湖、金門、連江三縣集滿時解鎖徽章。所有收藏可以回看，未蓋章位置可跳到對應縣市。
4. 使用帶有專案前綴與 schemaVersion 的 localStorage 鍵，例如 taiwan-adventure:progress:v1。僅存精簡 ID、時間、成就及偏好。處理舊版遷移、讀寫例外、損壞內容、配額不足及未知 ID。寫入失敗仍可用記憶體玩，顯示易懂的提醒。重設需二次確認，僅移除本網站專用鍵，禁止 localStorage.clear()。
5. 家長資訊清楚說明進度只存在目前瀏覽器，換裝置、清除資料或使用無痕模式可能無法保留。網站本身不蒐集姓名、定位、影像、錄音，不設廣告、第三方追蹤或公開排行榜。勿對託管服務的連線紀錄做零蒐集承諾。

### 朗讀、注音與可用性

- 內容使用臺灣繁體中文，主體標記 lang="zh-Hant-TW"。導覽短句、常用字，預設開啟注音。用原生 ruby / rt 排版，於建置時整理資料並校對多音字、地名及輕聲。確認 token 串回去等於原文。朗讀使用無注音的純文字。
- 語音按鈕由使用者主動點擊。先用有授權的本地錄音，缺檔時選擇瀏覽器可用的 zh-TW 語音，優先本機語音。處理 voiceschanged、播放被拒及無合適語音狀態，保留字幕且不封鎖操作。需使用網路語音時先在家長設定清楚說明並取得同意。切頁、關閉或重播前停止上一段，避免重疊。背景音樂預設關閉，音效和語音分別可控。
- 觸控替代按鈕至少 48×48 CSS px。可用 Tab、Enter、Space、Esc 操作，對話框管理焦點與還原，進度用 aria-live="polite"。提供單指替代操作，不靠顏色、聽覺、滑鼠懸停或精細拖曳才能玩。尊重 prefers-reduced-motion 與手動停用背景動畫設定。
- 缺圖片時顯示在地替代插圖與說明。內容載入失敗提供重試與回地圖，禁止白屏。首次發佈先確保線上靜態站可靠，完整離線 PWA 可留作後續，未測過前不要宣稱離線可用。

## 6. GitHub Pages 靜態發佈

預設為專案站，例如 `https://<owner>.github.io/taiwan-adventure/#/county/chiayi-county`。repo 可改名，禁止把帳號及路徑寫死。若部署於根站或有獨立網域，依實際公開 URL 的 pathname 設為 `/` 或對應子路徑。HashRouter 路由本身不加 repo 名，勿重複疊加 basename。

### Vite 路徑

以下配置可併入現有 vite.config.ts。開發時預設根目錄，CI 建置時用 Pages 站台回傳的 base_path，或由工作流程變數覆寫。請加上必要的 Node 型別與現有外掛。

```ts
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

const prefix = (process.env.PAGES_BASE_PATH ?? '').replace(/^\/+|\/+$/g, '')
export default defineConfig({
  plugins: [react()],
  base: prefix ? `/${prefix}/` : '/',
})
```

src 內的檔案使用 import；public 內的站內資產採用統一函式，傳入相對路徑，例如 media/bear/wave.svg。不要在字串中直接使用 /assets、/media 或 /data。檢查 CSS url、favicon、音檔、動態 JSON 及字型。不要對外部來源網址套用函式。

```ts
export const mediaUrl = (path: string) =>
  import.meta.env.BASE_URL + path.replace(/^\/+/, '')
```

### 可改用的工作流程

建立 `.github/workflows/deploy.yml`。下例適用 npm 與 main 分支，若預設分支或專案目錄不同請相應修改。確認 action 版本可用。建立對應的 package.json scripts，提交 package-lock.json 及 .nvmrc。CI 不可依賴本機未追蹤檔案。

```yaml
name: Publish Taiwan Adventure
on:
  push:
    branches: [main]
  workflow_dispatch:

permissions:
  contents: read

concurrency:
  group: taiwan-adventure-pages
  cancel-in-progress: false

jobs:
  build:
    runs-on: ubuntu-latest
    permissions:
      contents: read
      pages: read
    steps:
      - uses: actions/checkout@v7
      - uses: actions/setup-node@v7
        with:
          node-version-file: .nvmrc
          cache: npm
      - id: pages
        uses: actions/configure-pages@v6
      - run: npm ci
      - run: npm run lint
      - run: npm run typecheck
      - run: npm run validate:content
      - run: npm run test:unit
      - run: npm run build
        env:
          PAGES_BASE_PATH: ${{ vars.PAGES_BASE_PATH || steps.pages.outputs.base_path || '/' }}
      - run: npm run check:dist
      - uses: actions/upload-pages-artifact@v5
        with:
          path: dist

  deploy:
    needs: build
    runs-on: ubuntu-latest
    permissions:
      pages: write
      id-token: write
    environment:
      name: github-pages
      url: ${{ steps.publish.outputs.page_url }}
    steps:
      - id: publish
        uses: actions/deploy-pages@v5
```

將以下步驟寫入 README，包含首次發佈、後續更新與排錯。

1. 確認儲存庫與方案支援 Pages。GitHub Free 可用公開儲存庫，先檢查素材是否可公開再上傳。不得提交任何密鑰或私人素材。
2. 於 Settings → Pages → Build and deployment → Source 選 GitHub Actions。若已有不同的發佈流程，先確認是否需要遷移，避免雙重部署。
3. 檢查 main 或實際預設分支與工作流程一致。將經授權的專案變更推送至該分支，或從 Actions 手動執行工作流程。未獲授權時僅備好檔案與操作說明，不自行建立公開儲存庫、推送或變更網站設定。
4. 查看 Actions 的 build、deploy 與實際 page_url。若路徑有誤，比對該網址的 pathname 和 dist/index.html 的資產網址。必要時以 repository variable `PAGES_BASE_PATH` 覆寫，例如 `/taiwan-adventure/` 或 `/`，重建並複測。
5. 無法開啟時依序檢查 Pages Source、環境發佈權限、分支、上傳目錄、index.html、檔名大小寫和 base。首頁可用但縣市頁重整失敗時，確認網址含 `#/`。

官方參考：[GitHub Pages 簡介](https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages)、[Pages 工作流程](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages)、[Vite 靜態部署](https://vite.dev/guide/static-deploy.html#github-pages)、[configure-pages 輸出](https://github.com/actions/configure-pages/blob/main/action.yml)。

## 7. 測試、執行順序與驗收

先完成「首頁 → 嘉義縣 → 找兩個景點 → 接鐵軌 → 發車 → 護照 → 重整」的完整流程，再完成臺北與屏東，接著用共用遊戲元件及獨立素材補齊其餘 19 縣市，最後驗收打包產物。

| 類型 | 必測內容 |
|---|---|
| 靜態驗證 | 22 個唯一 ID 完全對上地圖、清單、遊戲與印章。至少 53 景點與 28 項美食或物產。無遺失資產、錯誤大小寫、空來源、待辦文案、無效座標或無解關卡 |
| 單元測試 | 用 Vitest 驗證重複點同景點、先玩再逛、先逛再玩、重複發章、徽章門檻、舊進度遷移、未知 ID、損壞儲存與拒絕寫入 |
| 遊戲測試 | 每一縣市有至少一條通關測例，檢查未完成狀態不發獎、重試、錯誤提示與無拖曳操作。重複發車不能發第二枚章 |
| 整合測試 | 用 Playwright 實際操作三個重點縣市與一個離島，逐一從清單進入 22 縣市，驗證返回、重整、直接連結、無音訊與減少動態。至少執行 Chromium 及 WebKit，有條件再做 iOS Safari 實機 |
| RWD | 320×568、390×844、768×1024、1024×768、1440×900。確認無橫向溢出、浮層遮擋及注音裁切。檢查鍵盤焦點與放大文字 |
| 發佈 | 根目錄和虛擬 repo 子目錄各驗一次。以純靜態伺服器掛載，關閉 SPA fallback，檢查深連結重新整理、動態 chunk、媒體及 Console 錯誤 |

請在專案中提供以下可重現指令並實際執行。test:unit 必須採單次模式，test:e2e 須有清楚的瀏覽器安裝及伺服器設定。check:dist 檢查當次打包輸出，不能改寫 dist。test:pages 自行在暫存目錄分別以 `/` 和 `/demo-repo/` 建置並按上述方式掛載測試。

```bash
npm ci
npm run lint
npm run typecheck
npm run validate:content
npm run test:unit
npm run build
npm run check:dist
npx playwright install chromium webkit
npm run test:e2e
npm run test:pages
```

交付完整原始碼、實際素材、建置設定、測試、README、來源授權清單與新增縣市內容教學。最後回報已完成縣市數、通過的測試、未驗證項目、缺少的素材與發佈狀態。區分本機建置通過與 GitHub Pages 實際上線，只有親自開啟公開網址並完成檢查後，才回報已驗證上線。
