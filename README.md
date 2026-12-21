# BeautyTaiwan

Beauty Taiwan · 台灣遊樂園

從[首頁](http://127.0.0.1:5173/)選取任一縣市，按「出發」。22 個縣市共有 110 個景點、28 項美食或物產與 22 個主題遊戲。參見[各地場景與遊戲截圖](docs/design.md)、[導覽資料來源](docs/sources.md)及[內容維護說明](docs/adding-content.md)。

五種小遊戲都可用觸控、滑鼠或鍵盤遊玩。點「提示」看線索，點「重來」重玩本關。遊戲途中關閉視窗會從第一關重新開始，已完成的遊戲和印章會保留。

| 玩法 | 兩關目標 | 試玩 |
|---|---|---|
| 全景拼圖 | 拼回 9 片、12 片，點兩片或拖曳交換 | [嘉義縣](http://127.0.0.1:5173/#/county/chiayi-county/game) |
| 三消 | 交換相鄰圖案，消除 30 個、48 個 | [屏東縣](http://127.0.0.1:5173/#/county/pingtung/game) |
| 打地鼠玩法 | 找到冒出的指定圖案 10 次、16 次 | [苗栗縣](http://127.0.0.1:5173/#/county/miaoli/game) |
| 套圈圈 | 選方向和力道，套中 4 次、6 次 | [基隆市](http://127.0.0.1:5173/#/county/keelung/game) |
| 飛鏢 | 先定左右再定上下，累積 12 分、18 分 | [臺北市](http://127.0.0.1:5173/#/county/taipei/game) |

找兩個不同景點並完成當地遊戲的兩關即可集章，先後不限。野餐籃收藏不列入景點數。以同一瀏覽器、同一網址開啟才能接續進度，無痕模式、換裝置或清除資料可能遺失。朗讀需要本機臺灣國語語音。網站不要求帳號、位置、錄音或相機權限。

## 旅行護照與設定

- [印章](http://127.0.0.1:5173/#/passport)有 22 個具名位置，點格子可以選取縣市。
- [收藏](http://127.0.0.1:5173/#/passport?tab=album)可分開看景點和美食，開啟圖卡可再聽導覽。
- [徽章](http://127.0.0.1:5173/#/passport?tab=badges)顯示四種成就的解鎖條件。集滿 22 枚印章可開啟環島紀念頁。
- [設定](http://127.0.0.1:5173/#/settings)可試聽、切換注音、全站聲音、導覽、音效、背景音樂和減少動態。給大人看提供資料來源與二次確認清除功能。

進度儲存在 taiwan-adventure:progress:v2。首次載入會讀取 Phase 2 的 v1 記錄，依合法項目重建印章與徽章，成功寫入後才移除舊鍵。遇到損壞或拒絕存取時改用記憶體並顯示提醒。清除只針對本專案進度，保留偏好。不同網址或連接埠的資料不會互通。

## 啟動

使用 .nvmrc 的 Node 24.14.0 和 npm。這台 Mac 若找不到 npm，在專案目錄先執行 `export PATH="$PWD/.local/bin:$PATH"`。該工具目錄僅供目前電腦使用，不隨專案發佈。

```sh
npm ci
npm run dev -- --host 127.0.0.1
```

不需要下載圖資或取得金鑰。正式建置執行 npm run build，將 dist 交由靜態主機供應。子目錄建置可用 `PAGES_BASE_PATH=/demo-repo/ npm run build`。HashRouter 不加入 repo 名稱。專案已包含自動部署工作流程，本機建置不會發佈。

## 檢查

```sh
npm run lint
npm run typecheck
npm run validate:content
npm run test:unit
npx playwright install chromium webkit firefox
npm run test:e2e
npm run build
npm run check:dist
npm run test:pages
node scripts/measure-home.mjs
```

測試會啟動或沿用 5173 的開發站。保持開發站執行時可用 npm run screens 重建五種尺寸的首頁和選取截圖。npm run screens:scenes 可重建場景截圖。npm run screens:passport 以隔離的示範資料重建護照截圖。test:pages 和相容指令 test:scenes 各自在暫存目錄建置根站及 /demo-repo/，以沒有 SPA fallback 的 HTTP 伺服器檢查 22 地深連結及重整。check:dist 只讀取及檢查目前的 dist。完整進度、遊戲與靜態站驗收見 [TASKS.md](TASKS.md)。

- [設計與操作](docs/design.md)
- [素材來源、授權與重建地圖](docs/sources.md)

## GitHub Pages 首次設定

1. 確認目標儲存庫和方案支援 [GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages)，檢查程式與圖片的公開權限。確認是否已有其他 Pages 流程，避免同時發佈。只在獲授權的儲存庫操作。
2. 在儲存庫的 **Settings → Pages → Build and deployment → Source** 選 **GitHub Actions**。確認 Actions 允許使用 GitHub 官方動作，且 github-pages 環境允許目標分支部署。詳見 [GitHub 官方工作流程說明](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages)。
3. [部署工作流程](.github/workflows/deploy.yml) 預設監聽 main。如實際分支不同，調整 push.branches。將本專案置於儲存庫根目錄，保留 .github、.nvmrc、package-lock.json、public、src、scripts、tests 與建置設定。不要提交 .local、node_modules、dist、測試結果或機密。自動部署使用工作流程權限，無須將個人權杖放進網站。
4. 將審核後的變更推送到部署分支。之後每次更新該分支即觸發測試與部署。亦可於 **Actions → Publish Taiwan Playground → Run workflow** 選擇部署分支手動執行。檢查 build 及 deploy 兩個工作，只有通過測試的 dist 會送到 github-pages。
5. 由 deploy 的環境網址開啟首頁，在網址末尾接上 `#/county/chiayi-county`，重整並試玩、蓋章及查看護照。實際公開網址通過檢查後再視為已驗證上線。

### 路徑與排錯

[configure-pages](https://github.com/actions/configure-pages/blob/main/action.yml) 提供 base_path。工作流程優先採用儲存庫變數 `PAGES_BASE_PATH`，其次採用 base_path，最後採用根目錄。改名或自訂網域時，先清除過時的覆寫。需手動調整時，在 Settings → Secrets and variables → Actions → Variables 設定公開網址的 pathname，例如 `/BeautyTaiwan/` 或 `/`。請勿填入主機名稱或 # 後面的路由。參見 [Vite 靜態部署](https://vite.dev/guide/static-deploy.html#github-pages)。

在本機驗證特定子目錄時，請讓建置和檢查共用同一個變數。

```sh
(export PAGES_BASE_PATH=/BeautyTaiwan/ && npm run build && npm run check:dist)
```

- 沒有觸發時，檢查工作流程檔案是否已推送、Actions 是否啟用及分支名稱。手動觸發需讓工作流程存在於預設分支。
- 發佈被拒時，核對 Pages Source、環境分支限制及核准要求。部署工作需要 pages 寫入與 id-token 寫入權限。
- 404 或白畫面時，確認上傳目錄為 dist、入口為 index.html，核對檔名大小寫，並比對實際 page_url 路徑及 dist/index.html 中的資產前綴。重新建置後再檢查。
- 只有深連結重整失敗時，確認網址含 `#/`，且沒有重複儲存庫名稱。

## 效能與驗收

首頁使用 public/media/map 內的縮圖，放大後改讀原圖。更換原圖時以 `node scripts/optimize-home.mjs` 重建縮圖並一併提交。效能量測須先以根目錄建置，再執行 `node scripts/measure-home.mjs`。細節見 [Phase 5 驗收紀錄](docs/verification.md)。
