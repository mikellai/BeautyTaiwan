import type { Guide } from "../trips";
export default {
  places: {
    hearts: {
      name: "七美雙心石滬",
      short: "雙心石滬",
      x: 16,
      y: 66,
      labelY: 81,
      story: "石牆在海裡圍成兩顆心。以前漁民利用潮水的升降，讓魚留在石滬裡。",
      source:
        "https://nchdb.boch.gov.tw/assets/overview/culturalLandscape/20061027000001",
    },
    basalt: {
      name: "大菓葉柱狀玄武岩",
      short: "大菓葉石柱",
      x: 76,
      y: 22,
      labelY: 38,
      story: "熔岩冷卻時裂開，形成一根根石柱。它們排在一起，像一面大石牆。",
      source: "https://www.tad.gov.tw/m1.aspx?id=A12-00345&sNo=0001016",
    },
    cross: {
      name: "澎湖跨海大橋",
      short: "澎湖大橋",
      story:
        "跨海大橋把白沙和西嶼連在一起。小汽車不用搭船，也能從一座島開到另一座島！",
      source: "https://www.tad.gov.tw/m1.aspx?id=658&sNo=0001016",
      x: 30,
      y: 23,
      labelY: 39,
    },
    erkan: {
      name: "二崁聚落",
      short: "二崁聚落",
      story:
        "二崁的老房子用當地的石頭砌成牆。找找看，石頭的顏色和屋瓦有什麼不同？",
      source: "https://www.tad.gov.tw/m1.aspx?id=11487&sNo=0001016",
      x: 50,
      y: 56,
      labelY: 78,
    },
    fenggui: {
      name: "風櫃洞",
      short: "風櫃洞",
      story:
        "海浪衝進岩洞，會發出呼呼的聲音。有時候水還會從岩縫噴出來，像海在打噴嚏！",
      source: "https://www.tad.gov.tw/m1.aspx?id=2143&sNo=0001016",
      x: 85,
      y: 64,
      labelY: 80,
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
