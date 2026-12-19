import type { Guide } from "../trips";
export default {
  places: {
    dahu: {
      name: "大湖草莓文化館",
      short: "草莓文化館",
      x: 22,
      y: 40,
      story: "大湖有一座介紹草莓的文化館。畫裡有一顆大草莓，躲在哪裡呢？",
      source: "https://www.tad.gov.tw/m1.aspx?id=A12-00257&sNo=0001016",
    },
    bridge: {
      name: "龍騰斷橋",
      short: "龍騰斷橋",
      x: 77,
      y: 42,
      story: "以前火車從橋上開過，後來地震震斷了橋。留下的紅磚橋墩像一排巨人。",
      source: "https://www.tad.gov.tw/m1.aspx?id=C100_342&sNo=0001016",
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
