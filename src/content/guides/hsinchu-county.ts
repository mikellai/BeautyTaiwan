import type { Guide } from "../trips";
export default {
  places: {
    neiwan: {
      name: "內灣老街",
      short: "內灣老街",
      x: 24,
      y: 45,
      story: "沿著老街走，找找以前放電影的戲院。你找到屋頂下的圓形圖案了嗎？",
      source:
        "https://ea01.moeaea.gov.tw/e0408/energy-smartcity/page/stronghold/show.aspx?num=79",
    },
    bridge: {
      name: "內灣吊橋",
      short: "內灣吊橋",
      x: 73,
      y: 48,
      story: "吊橋跨過油羅溪。看看兩邊彎彎的纜繩，橋面就吊在它們下面。",
      source: "https://www.tad.gov.tw/m1.aspx?id=10387&sNo=0001016",
    },
  },
  foods: {
    tea: {
      name: "客家擂茶",
      story: "用木棒把茶葉、花生和芝麻磨細，再加水。原來擂就是磨的意思！",
      source: "https://webc.hakka.gov.tw/findhakkafood/tea_inside2_chs.html",
      image: "food-hsinchu-county",
    },
  },
} satisfies Guide;
