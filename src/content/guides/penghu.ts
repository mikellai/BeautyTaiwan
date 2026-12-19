import type { Guide } from "../trips";
export default {
  places: {
    hearts: {
      name: "七美雙心石滬",
      short: "雙心石滬",
      x: 25,
      y: 48,
      story: "石牆在海裡圍成兩顆心。以前漁民利用潮水的升降，讓魚留在石滬裡。",
      source:
        "https://nchdb.boch.gov.tw/assets/overview/culturalLandscape/20061027000001",
    },
    basalt: {
      name: "大菓葉柱狀玄武岩",
      short: "大菓葉石柱",
      x: 76,
      y: 43,
      story: "熔岩冷卻時裂開，形成一根根石柱。它們排在一起，像一面大石牆。",
      source: "https://www.tad.gov.tw/m1.aspx?id=A12-00345&sNo=0001016",
    },
  },
  foods: {
    ice: {
      name: "仙人掌冰",
      story: "仙人掌也會結果實。看看用果實做成的冰，顏色像哪一朵花？",
      source:
        "https://www.penghu-nsa.gov.tw/TravelInformationAccommodationDetailC001200.aspx?Cond=52c9fbc0-ed13-4ba2-8c9a-ded5fdbf0e2b&Language=1028&SearchAdvanced=False&SortType=1",
      image: "food-penghu",
    },
  },
} satisfies Guide;
