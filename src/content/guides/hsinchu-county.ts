import type { Guide } from "../trips";
export default {
  places: {
    neiwan: {
      name: "內灣老街",
      short: "內灣老街",
      x: 26,
      y: 24,
      labelY: 39,
      story: "沿著老街走，找找以前放電影的戲院。你找到屋頂下的圓形圖案了嗎？",
      source:
        "https://ea01.moeaea.gov.tw/e0408/energy-smartcity/page/stronghold/show.aspx?num=79",
    },
    bridge: {
      name: "內灣吊橋",
      short: "內灣吊橋",
      x: 49,
      y: 56,
      labelY: 77,
      story: "吊橋跨過油羅溪。看看兩邊彎彎的纜繩，橋面就吊在它們下面。",
      source: "https://www.tad.gov.tw/m1.aspx?id=10387&sNo=0001016",
    },
    leofoo: {
      name: "六福村主題遊樂園",
      short: "六福村",
      story:
        "關西的六福村裡，可以玩遊樂設施，也可以觀察動物。你想先搭車兜風，還是先找動物？",
      source:
        "https://romantichakka.hakka.gov.tw/zh-tw/attraction/spot?a=928&id=2214",
      x: 74,
      y: 24,
      labelY: 39,
    },
    hexing: {
      name: "合興車站",
      short: "合興車站",
      story:
        "內灣線上有一座木造的小車站。閉上眼睛想一想，火車進站時會聽到哪些聲音？",
      source:
        "https://www.railway.gov.tw/tra-tip-web/tip/tip00H/tipH21/view?tripNo=52c93a485cfc4aba9700195bef72b147",
      x: 83,
      y: 60,
      labelY: 78,
    },
    beipu: {
      name: "北埔冷泉",
      short: "北埔冷泉",
      story:
        "從地底冒出來的泉水也有涼涼的！北埔的泉水含有礦物，還會帶一點淡黃色。",
      source: "https://www.trimt-nsa.gov.tw/zh-tw/attraction/51/",
      x: 15,
      y: 63,
      labelY: 80,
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
