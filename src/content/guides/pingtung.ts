import type { Guide } from "../trips";
export default {
  places: {
    park: {
      name: "墾丁國家公園",
      short: "墾丁",
      x: 81,
      y: 20,
      labelY: 33,
      story: "墾丁有藍色的海，也有珊瑚礁形成的陸地。岩石上還長著植物呢！",
      source: "https://www.taiwan.nps.gov.tw/home/zh-tw/topic/18658.html",
    },
    light: {
      name: "鵝鑾鼻燈塔",
      short: "鵝鑾鼻燈塔",
      x: 49,
      y: 31,
      cardY: 27,
      labelY: 48,
      story: "白色的圓塔站在海邊。天黑時，燈光能幫船隻辨認方向。",
      source: "https://www.tad.gov.tw/m1.aspx?id=A12-00181&sNo=0001016",
    },
    aquarium: {
      name: "國立海洋生物博物館",
      short: "海生館",
      x: 20,
      y: 58,
      labelY: 78,
      story: "走進海生館，認識臺灣水裡的生物。還有一個展館叫做珊瑚王國！",
      source:
        "https://www.nmmba.gov.tw/cp.aspx?n=22E3BC8A4FF53F8A&s=E63F00A39FBDAE70",
    },
    island: {
      name: "小琉球",
      short: "小琉球",
      x: 85,
      y: 66,
      labelY: 81,
      story: "看，海邊的石頭上面寬，下面細。它有個可愛的名字，叫花瓶岩。",
      source: "https://www.dbnsa.gov.tw/attraction/AttractionPage?a=222",
    },
    bay: {
      name: "大鵬灣",
      short: "大鵬灣",
      x: 17,
      y: 19,
      labelY: 35,
      story: "鵬灣跨海大橋的橋面可以抬起來。猜猜看，船要從哪裡通過呢？",
      source: "https://www.dbnsa.gov.tw/zh-TW/attraction/AttractionPage?a=198",
    },
  },
  foods: {
    pork: {
      name: "萬巒豬腳",
      image: "food6",
      story: "萬巒豬腳的皮很有彈性。吃的時候，還可以沾上蒜香醬汁。",
      source: "https://dict.th.gov.tw/detailPage.aspx?Ca=171&ID=2331",
    },
    shrimp: {
      name: "東港櫻花蝦",
      image: "food7",
      story: "東港的漁民會捕櫻花蝦。粉紅的小蝦像不像一片片花瓣？",
      source: "https://fae.moa.gov.tw/map/food_item.php?id=303&type=AS02",
    },
    cocoa: {
      name: "屏東可可",
      image: "food8",
      story: "屏東有農人種可可樹。果實裡的種子就是做巧克力的可可豆！",
      source: "https://ezgo.ardswc.gov.tw/zh-tw/spot/7721/",
    },
  },
} satisfies Guide;
