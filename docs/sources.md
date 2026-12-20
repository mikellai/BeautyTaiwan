# 台灣遊樂園素材與授權

## 行政界線

2026-12-19 取自內政部國土測繪中心 [直轄市、縣市界線（TWD97 經緯度）](https://data.gov.tw/dataset/7442)，[政府資料開放授權條款第 1 版](https://data.gov.tw/license)。使用 SHP 檔 COUNTY_MOI_1140318，版本日期 2025-03-18。原始資料由國土測繪中心提供，本專案進行投影、簡化、裁框及美術改作，僅供地理教育示意。

由資料集頁下載 SHP 壓縮檔，解開同名 shp、dbf 及相關檔案。原壓縮檔 SHA-256 為 9ff4d337e03a711d7e17caaf4d0c46a0fe2c6bd3660b321a2e35123030d8491c。

```sh
npm run prepare-map -- /path/to/COUNTY_MOI_1140318.shp
npm run validate:content
npm run test:e2e
```

依 UTF-8 讀取 COUNTYCODE，透過 src/content/counties.ts 對應固定 ID 及 COUNTYNAME。TopoJSON 共用邊界簡化後使用近似北緯 23.5 度標準緯線的等距圓柱投影，輸出 src/content/map.json。SVG 採奇偶填色保留內洞。離島框分別聚焦澎湖、金門、馬祖主要島群，離島和本島比例不同。遠方島礁可能在顯示範圍之外。小琉球屬屏東、綠島與蘭嶼屬臺東，測試使用 SVG 幾何抽查。

## 美術與圖示

- 本專案於 2026-12-19 使用 OpenAI 圖像生成工具製作字標 logo、海面 sea、紙船熊寶 bear 及角色設定 wave、point、think、stamp。由本專案分割與轉檔為 public/media 下的 WebP 圖層。
- 同批生成的玩具插畫包括 tower、mill、train、crane、balloon、turtle、whale，以及山景 mountain、樹林 trees、稻田 farm、船 boat、海鷗 gull。未使用觀光網站照片。個別縣市預覽可共用主題圖，後續專屬場景另製。
- 護照外觀、引線、地形與操作元件以 CSS、SVG 製作。介面線條圖示使用 lucide-react，完整授權保留在 [lucide-LICENSE.txt](../public/lucide-LICENSE.txt)。
- 問句依專案提供的玩法表撰寫。正式景點解說、物產與文化故事需於各縣市製作階段分別列出查核來源。

## Phase 2 導覽查核

2026-12-19 查核。以下連結用於地點、食材或地方文化的文字查證。導覽與提問另行撰寫，未引用官網圖片。

### 嘉義縣

- [阿里山國家森林遊樂區 文本依據](https://recreation.forest.gov.tw/Trail/RT?tr_id=094)
- [奮起湖老街 文本依據](https://www.ali-nsa.net/zh-tw/attractions/detail/157)
- [太平雲梯 文本依據](https://www.ali-nsa.net/zh-tw/attractions/detail/263)
- [故宮南院 文本依據](https://south.npm.gov.tw/AboutUs/Info.htm)
- [東石漁人碼頭 文本依據](https://ezgo.ardswc.gov.tw/theme/fishery/)
- [阿里山高山茶 文本依據](https://www.ali-nsa.net/zh-tw/explore/local-flavors)
- [奮起湖便當 文本依據](https://www.ali-nsa.net/zh-tw/explore/local-flavors)
- [東石鮮蚵 文本依據](https://ezgo.ardswc.gov.tw/theme/fishery/)

### 臺北市

- [台北 101 文本依據](https://www.travel.taipei/zh-tw/attraction/details/217)
- [臺北市立動物園 文本依據](https://funpass.travel.taipei/product/info/v9VB)
- [貓空纜車 文本依據](https://www.travel.taipei/zh-tw/news/details/67321)
- [象山 文本依據](https://travel.taipei/zh-tw/news/details/68504)
- [士林夜市 文本依據](https://www.travel.taipei/zh-tw/attraction/details/1536)
- [牛肉麵 文本依據](https://www.travel.taipei/file/2809/#page=27)
- [胡椒餅 文本依據](https://www.tad.gov.tw/m1.aspx?sNo=0000072)
- [蚵仔煎 文本依據](https://www.travel.taipei/zh-tw/attraction/details/1536)

### 屏東縣

- [墾丁國家公園 文本依據](https://www.taiwan.nps.gov.tw/home/zh-tw/topic/18658.html)
- [鵝鑾鼻燈塔 文本依據](https://www.tad.gov.tw/m1.aspx?id=A12-00181&sNo=0001016)
- [國立海洋生物博物館 文本依據](https://www.nmmba.gov.tw/cp.aspx?n=22E3BC8A4FF53F8A&s=E63F00A39FBDAE70)
- [小琉球 文本依據](https://www.dbnsa.gov.tw/attraction/AttractionPage?a=222)
- [大鵬灣 文本依據](https://www.dbnsa.gov.tw/zh-TW/attraction/AttractionPage?a=198)
- [萬巒豬腳 文本依據](https://dict.th.gov.tw/detailPage.aspx?Ca=171&ID=2331)
- [東港櫻花蝦 文本依據](https://fae.moa.gov.tw/map/food_item.php?id=303&type=AS02)
- [屏東可可 文本依據](https://ezgo.ardswc.gov.tw/zh-tw/spot/7721/)

### Phase 2 美術與語音

2026-12-19 以 OpenAI 圖像生成工具製作三地全景、海底世界、三棟樓及九項物產，分割、轉為 WebP 放在 public/media/scenes。景點卡從全景局部取景，背景是遊戲示意，不表示真實路線、建築比例、動物分布或景點距離。海底照片由插畫裁切，無需相機。沿用首頁熊寶與地標作為引導和印章。注音以 pinyin-pro、pinyin-to-zhuyin 產生初稿，人工修訂讀音與詞組規則。語音使用裝置的本機 zh-TW 語音，沒有內附可再散布的錄音檔。

## Phase 3　印章、徽章與音樂

2026-12-19 以 OpenAI 圖像生成工具製作 19 枚縣市印章圖樣與 4 枚成就徽章，切分並轉成 WebP 放在 public/media/stamps 和 public/media/awards。臺北市、嘉義縣、屏東縣沿用首頁製作的高樓、火車與海龜。護照以 CSS 製作，背景旋律與音效由本站以 Web Audio 合成。家長頁連結的 public/sources.html 由 npm run sources 依全臺導覽資料產生。

## Phase 4　新增 19 地的導覽查核與美術

2026-12-19 查閱。以下以導覽名稱標記對應來源，連結指向文字參考資料。導覽均為本專案改寫，未重製參考網頁的照片、錄音或地圖。

19 幅全景、19 張物產插畫和遊戲小物由本專案使用 OpenAI 圖像生成工具製作，網站採 WebP，另搭配本站繪製的 SVG 任務圖層、既有印章與 Lucide 圖示。圖像依生成服務條款使用，不主張官方背書或第三方作品授權。全景將不同地點組成示意場景，不能作為旅行路線或方位依據。朗讀沿用本機語音。

### 新北市

- [九份老街 · newtaipei.travel](https://newtaipei.travel/zh-tw/Attractions/Detail/109990)
- [十分老街 · newtaipei.travel](https://newtaipei.travel/zh-tw/attractions/detail/110037)
- [九份芋圓 · newtaipei.travel](https://newtaipei.travel/zh-tw/shop/detail/206796)

### 基隆市

- [基隆港 · www.motc.gov.tw](https://www.motc.gov.tw/ch/app/news_list/view?id=14&module=news&serno=6177029a-1635-47d0-b8cc-cb7828ef214d)
- [正濱漁港 · ocean.taiwan.gov.tw](https://ocean.taiwan.gov.tw/web_media_main.aspx?guid=DF3D8461-06B4-4963-981B-C734F784DD40)
- [基隆魚丸 · shop.mjac.moj.gov.tw](https://shop.mjac.moj.gov.tw/20/_pages/product/show.php?num=31)

### 桃園市

- [桃園國際機場 · www.caa.gov.tw](https://www.caa.gov.tw/RegularForeignFlight.aspx?a=2551&lang=1)
- [大溪老街 · travel.tycg.gov.tw](https://travel.tycg.gov.tw/zh-tw/travel/attraction/414?OpBrowser=1)
- [大溪豆干 · travel.tycg.gov.tw](https://travel.tycg.gov.tw/zh-tw/travel/irresistible-souvenirs)

### 新竹市

- [南寮漁港 · kids.hccg.gov.tw](https://kids.hccg.gov.tw/resources-detail.php?id=JCU1OSMh)
- [新竹市玻璃工藝博物館 · ea01.moeaea.gov.tw](https://ea01.moeaea.gov.tw/e0408/energy-smartcity/page/stronghold/show.aspx?num=81)
- [新竹米粉 · www.tad.gov.tw](https://www.tad.gov.tw/m1.aspx?sNo=0027003)

### 新竹縣

- [內灣老街 · ea01.moeaea.gov.tw](https://ea01.moeaea.gov.tw/e0408/energy-smartcity/page/stronghold/show.aspx?num=79)
- [內灣吊橋 · www.tad.gov.tw](https://www.tad.gov.tw/m1.aspx?id=10387&sNo=0001016)
- [客家擂茶 · webc.hakka.gov.tw](https://webc.hakka.gov.tw/findhakkafood/tea_inside2_chs.html)

### 苗栗縣

- [大湖草莓文化館 · www.tad.gov.tw](https://www.tad.gov.tw/m1.aspx?id=A12-00257&sNo=0001016)
- [龍騰斷橋 · www.tad.gov.tw](https://www.tad.gov.tw/m1.aspx?id=C100_342&sNo=0001016)
- [大湖草莓 · qrc.afa.gov.tw](https://qrc.afa.gov.tw/blog/0905000003)

### 臺中市

- [高美濕地 · travel.taichung.gov.tw](https://travel.taichung.gov.tw/zh-tw/attractions/intro/1416)
- [臺中國家歌劇院 · travel.taichung.gov.tw](https://travel.taichung.gov.tw/file/1532/#page=20)
- [珍珠奶茶 · www.economic.taichung.gov.tw](https://www.economic.taichung.gov.tw/2288872/post)

### 彰化縣

- [彰化扇形車庫 · www.tad.gov.tw](https://www.tad.gov.tw/m1.aspx?id=A12-00401&sNo=0001016)
- [八卦山大佛 · www.trimt-nsa.gov.tw](https://www.trimt-nsa.gov.tw/zh-tw/attraction/15/)
- [彰化肉圓 · obesity.chshb.gov.tw](https://obesity.chshb.gov.tw/snack_content01.aspx?mno=41&sno=162)

### 南投縣

- [日月潭 · www.sunmoonlake.gov.tw](https://www.sunmoonlake.gov.tw/zh-tw/guides/ArticlesFull?a=32)
- [清境農場 · travel.nantou.gov.tw](https://travel.nantou.gov.tw/attractions/qingjing-farm/)
- [日月潭紅茶 · www.sunmoonlake.gov.tw](https://www.sunmoonlake.gov.tw/zh-TW/Shop/Stores?a=45&id=205)

### 雲林縣

- [雲林布袋戲館 · lunbei.yunlin.gov.tw](https://lunbei.yunlin.gov.tw/News_Content.aspx?n=2685&s=615365)
- [虎尾糖廠 · www.moea.gov.tw](https://www.moea.gov.tw/mns/Populace/news/News.aspx?kind=1&menu_id=40&news_id=124795)
- [雲林花生 · fae.moa.gov.tw](https://fae.moa.gov.tw/map/food_item.php?id=121&type=AS02)

### 嘉義市

- [檜意森活村 · recreation.forest.gov.tw](https://recreation.forest.gov.tw/Forestry/CP?typ_id=0900021)
- [阿里山林業鐵路嘉義車庫園區 · afrch.forest.gov.tw](https://afrch.forest.gov.tw/0000149)
- [嘉義火雞肉飯 · nit.immigration.gov.tw](https://nit.immigration.gov.tw/Multicultural/Detail/76b0b0e4-7b4f-4954-be68-b5d9a3956f8e)

### 臺南市

- [井仔腳瓦盤鹽田 · www.swcoast-nsa.gov.tw](https://www.swcoast-nsa.gov.tw/zh-tw/attraction/details/369)
- [赤崁樓 · www.tad.gov.tw](https://www.tad.gov.tw/m1.aspx?id=10889&sNo=0001016)
- [安平蝦捲 · www.twtainan.net](https://www.twtainan.net/zh-tw/shop/cuisines/)

### 高雄市

- [高雄港 · www.tad.gov.tw](https://www.tad.gov.tw/m1.aspx?id=9351&sNo=0001121)
- [駁二藝術特區 · pier2.khcc.gov.tw](https://pier2.khcc.gov.tw/about)
- [木瓜牛奶 · edbkcg-fs.kcg.gov.tw](https://edbkcg-fs.kcg.gov.tw/News_Photo_Content.aspx?n=F9708F71674DF16E&s=5AF57ABB8DDD169C&sms=FC754D463CA180F5)

### 宜蘭縣

- [三星青蔥文化館 · travel.yilan.gov.tw](https://travel.yilan.gov.tw/zh-tw/attraction/330/)
- [冬山河親水公園 · www.tad.gov.tw](https://www.tad.gov.tw/m1.aspx?id=241&sNo=0001106)
- [三星蔥油餅 · shop.mjac.moj.gov.tw](https://shop.mjac.moj.gov.tw/19/_pages/product/wforward.php?product=31)

### 花蓮縣

- [清水斷崖 · www.taroko.gov.tw](https://www.taroko.gov.tw/ch/trailsAttractions/attractions/8)
- [七星潭 · ocean.taiwan.gov.tw](https://ocean.taiwan.gov.tw/web_media_main.aspx?guid=3001C0FF-FF61-465A-BD67-86ED4A487D85)
- [花蓮麻糬 · tour-hualien.hl.gov.tw](https://tour-hualien.hl.gov.tw/TourContent.aspx?n=117&s=933)

### 臺東縣

- [鹿野高臺 · www.erv-nsa.gov.tw](https://www.erv-nsa.gov.tw/file/734/#page=1)
- [三仙台 · www.tad.gov.tw](https://www.tad.gov.tw/m1.aspx?id=745&sNo=0001123)
- [臺東釋迦 · fae.moa.gov.tw](https://fae.moa.gov.tw/map/food_item.php?id=142)

### 澎湖縣

- [七美雙心石滬 · nchdb.boch.gov.tw](https://nchdb.boch.gov.tw/assets/overview/culturalLandscape/20061027000001)
- [大菓葉柱狀玄武岩 · www.tad.gov.tw](https://www.tad.gov.tw/m1.aspx?id=A12-00345&sNo=0001016)
- [仙人掌冰 · www.penghu-nsa.gov.tw](https://www.penghu-nsa.gov.tw/TravelInformationAccommodationDetailC001200.aspx?Cond=52c9fbc0-ed13-4ba2-8c9a-ded5fdbf0e2b&Language=1028&SearchAdvanced=False&SortType=1)

### 金門縣

- [山后民俗文化村 · kinmen.travel](https://kinmen.travel/zh-tw/travel/attraction/517)
- [中蘭風獅爺 · kinmen.travel](https://kinmen.travel/zh-tw/travel/attraction/577)
- [金門貢糖 · kinmen.travel](https://kinmen.travel/zh-tw/shop/details/2843)

### 連江縣

- [芹壁聚落 · theme.matsu-nsa.gov.tw](https://theme.matsu-nsa.gov.tw/beautiful_matsu_civilization3.html)
- [北海坑道 · www.matsu-nsa.gov.tw](https://www.matsu-nsa.gov.tw/zh-TW/service/beihai-tunnel)
- [繼光餅 · www.matsu-nsa.gov.tw](https://www.matsu-nsa.gov.tw/zh-TW/feature-food)

### 延伸資料

- [馬祖藍眼淚](https://www.matsu-nsa.gov.tw/zh-TW/topics/11)
- [臺灣鯨豚種類與特徵](https://www.oca.gov.tw/userfiles/A47020000A/files/D1-C3-M2%20%E8%87%BA%E7%81%A3%E9%AF%A8%E8%B1%9A%E7%A8%AE%E9%A1%9E%E8%88%87%E7%89%B9%E5%BE%B5%283%29.pdf#page=2)

## 五景點擴充（2026-12-20）

新增 57 則導覽由本站依下列資料改寫。全景為多地合成的繪本示意，站內圖像由本專案使用內建 OpenAI imagegen 製作，未使用參考網站的圖像或錄音。見[完整提示與檔案位置](scene-prompts.md)。全景為遊戲場景，建築外觀與實際展品可能不同。朗讀沿用裝置本機國語語音。

### 新北市

- [野柳地質公園 · 北海岸及觀音山國家風景區管理處觀光資訊網](https://www.northguan-nsa.gov.tw/USER/article.aspx?SNo=04002756)
- [淡水紅毛城 · 淡水紅毛城](https://www.tshs.ntpc.gov.tw/xmdoc/cont?sid=0L271521471889545285&xsmsid=0L271515544528923536)
- [新北市立鶯歌陶瓷博物館 · 新北市立鶯歌陶瓷博物館](https://www.museum.ntpc.gov.tw/xmdoc/cont?sid=0G297836758185999261&xsmsid=0G275735901206394658)

### 基隆市

- [和平島地質公園 · 交通部觀光署-觀光景點](https://www.tad.gov.tw/m1.aspx?id=635&sno=0001016)
- [國立海洋科技博物館 · 國立海洋科技博物館-常設展](https://www.nmmst.gov.tw/chhtml/contenttab/220/1598/486)
- [白米甕砲台 · 歷史古蹟](https://travel.klcg.gov.tw/TourContent.aspx?n=7830&s=556)

### 桃園市

- [石門水庫 · 石門水庫行 | 桃園觀光導覽網](https://travel.tycg.gov.tw/zh-tw/travel/shihmen-reservoir-tour)
- [永安漁港 · 永安漁港](https://drivetaiwan.thb.gov.tw/tw/cp-3-307-d5ee0-1.html)
- [虎頭山公園 · 奧爾森林學堂](https://www.scenic.tycg.gov.tw/News_Content.aspx?n=9500&s=997271)

### 新竹市

- [新竹市立動物園 · 景點介紹｜新竹市觀光旅遊網](https://tourism.hccg.gov.tw/guide/attractions?item=3535)
- [新竹火車站 · 文化部文化資產局-國家文化資產網](https://nchdb.boch.gov.tw/assets/overview/monument/19980623000001)
- [青青草原 · 景點介紹｜新竹市觀光旅遊網](https://tourism.hccg.gov.tw/guide/attractions?item=3592)

### 新竹縣

- [六福村主題遊樂園 · 好玩景點](https://romantichakka.hakka.gov.tw/zh-tw/attraction/spot?a=928&id=2214)
- [合興車站 · 國營臺灣鐵路股份有限公司](https://www.railway.gov.tw/tra-tip-web/tip/tip00H/tipH21/view?tripNo=52c93a485cfc4aba9700195bef72b147)
- [北埔冷泉 · 北埔冷泉－參山國家風景區管理處](https://www.trimt-nsa.gov.tw/zh-tw/attraction/51/)

### 苗栗縣

- [飛牛牧場 · 環境教育設施場所 檢視 - 環境教育認證系統](https://neecs.moenv.gov.tw/Home/PlaceQryView?id=a8cd9f52-33cb-4d6e-9da7-70517816c754)
- [三義木雕博物館 · 苗栗縣政府](https://www.sanyi.gov.tw/News_Content.aspx?n=3559&s=135110)
- [勝興車站 · 交通部觀光署-觀光景點](https://www.tad.gov.tw/m1.aspx?id=C100_341&sNo=0001016)

### 臺中市

- [國立自然科學博物館 · 臺中市觀光旅遊網](https://travel.taichung.gov.tw/zh-tw/Attractions/Intro/418/)
- [東豐自行車綠廊 · 臺中市觀光旅遊網](https://travel.taichung.gov.tw/zh-tw/Experience/CyclingTrip/3/%E6%9D%B1%E8%B1%90%E8%87%AA%E8%A1%8C%E8%BB%8A%E9%81%93)
- [霧峰林家宮保第園區 · 臺中市觀光旅遊網](https://travel.taichung.gov.tw/zh-tw/Attractions/Intro/935/)

### 彰化縣

- [鹿港老街 · 鹿港老街-彰化縣政府](https://tourism.chcg.gov.tw/AttractionsContent.aspx?chk=a85eda86-370a-434e-b612-b04b3dc848ab&id=152&l=TW)
- [田尾公路花園 · 田尾公路花園-彰化縣政府](https://tourism.chcg.gov.tw/AttractionsContent.aspx?chk=02d9d045-486c-4325-9d3c-a22b2aea5983&id=7)
- [芳苑海空步道 · 芳苑海空步道-彰化縣政府](https://tourism.chcg.gov.tw/AttractionsContent.aspx?chk=c23fe166-038d-4c0b-9c13-e44354a69e3a&id=450&l=TW)

### 南投縣

- [溪頭自然教育園區 · 溪頭自然教育園區 | 南投旅遊網](https://travel.nantou.gov.tw/attractions/xitou-forest-recreational-center/)
- [九族文化村 · 九族文化村 | 南投旅遊網](https://travel.nantou.gov.tw/attractions/formosan-aboriginal-culture-village/)
- [車埕火車站 · 車埕火車站-日月潭國家風景區管理處觀光旅遊網](https://www.sunmoonlake.gov.tw/zh-tw/Attractions/Attractions?a=20&id=113)

### 雲林縣

- [北港朝天宮 · 北港朝天宮．迎媽祖-臺灣宗教文化地圖-臺灣宗教百景](https://taiwangods.moi.gov.tw/Religious_Culture/html/Landscape/1_0011.aspx?i=57)
- [古坑綠色隧道 · 古坑綠色隧道 - 慢遊雲林](https://tour.yunlin.gov.tw/main/modules/MySpace/index.php?xmlid=1036755)
- [西螺延平老街 · 活動訊息-品牌一條街](https://serv.gcis.nat.gov.tw/mainstreetbranding/map/detail/205)

### 嘉義市

- [射日塔 · 交通部觀光署-嘉義市](https://www.tad.gov.tw/m1.aspx?id=8990&sNo=0001117)
- [蘭潭水庫 · 蘭潭水庫](https://www.wra.gov.tw/News_Content.aspx?n=3254&s=19380)
- [嘉義市立博物館 · 交通部觀光署-觀光景點](https://www.tad.gov.tw/m1.aspx?id=9550&sNo=0001016)

### 臺南市

- [安平古堡 · 安平古堡-臺南市政府文化局古蹟營運科](https://historic.tainan.gov.tw/index.php?id=58&lang=cht&option=module&task=pageinfo)
- [奇美博物館 · 交通部觀光署-台南市](https://www.tad.gov.tw/m1.aspx?id=2574&sNo=0001119)
- [四草綠色隧道 · 四草綠色隧道](https://www.swcoast-nsa.gov.tw/zh-tw/attraction/details/000300)

### 高雄市

- [壽山動物園 · 壽山動物園打造人熊友善環境 黑熊展現豐富行為多樣姿態](https://zoo.kcg.gov.tw/zh-tw/news/66/)
- [高雄燈塔 · 交通部觀光署-觀光景點](https://www.tad.gov.tw/m1.aspx?id=A12-00183&sNo=0001016)
- [美濃湖 · 美濃景點](https://khh-hakkatravel.kcg.gov.tw/meinong/)

### 宜蘭縣

- [龜山島 · 龜山島－宜蘭勁好玩](https://travel.yilan.gov.tw/zh-tw/attraction/348/)
- [國立傳統藝術中心宜蘭傳藝園區 · 宜蘭傳藝園區－宜蘭勁好玩](https://travel.yilan.gov.tw/zh-tw/attraction/231/)
- [羅東林業文化園區 · 羅東林業文化園區－宜蘭勁好玩](https://travel.yilan.gov.tw/zh-tw/attraction/426/)

### 花蓮縣

- [鯉魚潭 · 好玩景點](https://romantichakka.hakka.gov.tw/zh-TW/attraction/Spot?a=928&id=2238)
- [林田山林業文化園區 · 林田山林業文化園區](https://www.forest.gov.tw/0000221)
- [石梯坪 · 石梯坪－東部海岸國家風景區觀光資訊網](https://www.eastcoast-nsa.gov.tw/zh-tw/attractions/detail/12/)

### 臺東縣

- [池上伯朗大道 · 交通部觀光署-台東縣](https://www.tad.gov.tw/m1.aspx?id=A12-00329&sNo=0001123)
- [初鹿牧場 · 交通部觀光署-觀光景點](https://www.tad.gov.tw/m1.aspx?id=8227&sNo=0001016)
- [綠島燈塔 · 綠島燈塔 | 台東觀光旅遊網](https://tour.taitung.gov.tw/zh-tw/attraction/details/377)

### 澎湖縣

- [澎湖跨海大橋 · 交通部觀光署-觀光景點](https://www.tad.gov.tw/m1.aspx?id=658&sNo=0001016)
- [二崁聚落 · 交通部觀光署-觀光景點](https://www.tad.gov.tw/m1.aspx?id=11487&sNo=0001016)
- [風櫃洞 · 交通部觀光署-觀光景點](https://www.tad.gov.tw/m1.aspx?id=2143&sNo=0001016)

### 金門縣

- [莒光樓 · 莒光樓](https://kinmen.travel/zh-tw/travel/attraction/389)
- [翟山坑道 · 這裡超涼快  來金門避暑吧｜最涼金門一日遊程，這樣玩不流汗！](https://www.kinmen.travel/zh-tw/discover/tour/593)
- [得月樓 · 得月樓](https://kinmen.travel/zh-tw/travel/attraction/654)

### 連江縣

- [大坵島 · 馬祖國家風景區觀光資訊網](https://www.matsu-nsa.gov.tw/zh-TW/topics/10)
- [東湧燈塔 · 東引鄉東湧燈塔｜Matsu eTravel](https://etravel.matsu.gov.tw/trip/465efa9e-a2f7-11ee-9a18-06ce46275b65)
- [鐵堡 · 馬祖國家風景區觀光資訊網](https://www.matsu-nsa.gov.tw/zh-TW/attractions/1474)

## 首頁平面字標

首頁的 `public/media/wordmark.svg` 使用 [justfont 的 jf open 粉圓 2.1](https://github.com/justfont/open-huninn-font/releases/tag/v2.1)（SIL Open Font License 1.1）製作「台灣遊樂園」五字的向量輪廓，逐字配置顏色與角度，另繪愛心和星光。網站使用靜態 SVG，不需載入外部字型。
