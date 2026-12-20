import type { Guide } from "../trips";
export default {
  places: {
    dahu: {
      name: "大湖草莓文化館",
      short: "草莓文化館",
      x: 25,
      y: 23,
      labelY: 37,
      story: "大湖有一座介紹草莓的文化館。畫裡有一顆大草莓，躲在哪裡呢？",
      source: "https://www.tad.gov.tw/m1.aspx?id=A12-00257&sNo=0001016",
    },
    bridge: {
      name: "龍騰斷橋",
      short: "龍騰斷橋",
      x: 75,
      y: 23,
      labelY: 38,
      story: "以前火車從橋上開過，後來地震震斷了橋。留下的紅磚橋墩像一排巨人。",
      source: "https://www.tad.gov.tw/m1.aspx?id=C100_342&sNo=0001016",
    },
    ranch: {
      name: "飛牛牧場",
      short: "飛牛牧場",
      story:
        "通霄的山坡上有大片牧草地。乳牛低頭吃草，再抬頭慢慢嚼，你能學學看嗎？",
      source:
        "https://neecs.moenv.gov.tw/Home/PlaceQryView?id=a8cd9f52-33cb-4d6e-9da7-70517816c754",
      x: 15,
      y: 61,
      labelY: 80,
    },
    wood: {
      name: "三義木雕博物館",
      short: "木雕博物館",
      story:
        "三義的木雕師傅能把木頭刻成動物。看看木頭上的紋路，像不像動物身上的花紋？",
      source: "https://www.sanyi.gov.tw/News_Content.aspx?n=3559&s=135110",
      x: 48,
      y: 52,
      labelY: 72,
    },
    shengxing: {
      name: "勝興車站",
      short: "勝興車站",
      story:
        "以前火車要一路爬上山，才能到達勝興車站。站在月臺上，想像火車正從山裡開出來！",
      source: "https://www.tad.gov.tw/m1.aspx?id=C100_341&sNo=0001016",
      x: 81,
      y: 55,
      labelY: 76,
    },
  },
  foods: {
    berry: {
      name: "大湖草莓",
      story: "大湖的田裡種著草莓。果實外面那一點一點的顆粒，你看到了嗎？",
      source: "https://qrc.afa.gov.tw/blog/0905000003",
      image: "food-miaoli",
    },
  },
} satisfies Guide;
