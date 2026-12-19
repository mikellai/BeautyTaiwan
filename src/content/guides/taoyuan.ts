import type { Guide } from "../trips";
export default {
  places: {
    airport: {
      name: "桃園國際機場",
      short: "桃園機場",
      x: 21,
      y: 33,
      story:
        "飛機從跑道起飛，帶著旅客前往不同的國家。猜猜看，這架飛機要飛去哪裡？",
      source: "https://www.caa.gov.tw/RegularForeignFlight.aspx?a=2551&lang=1",
    },
    daxi: {
      name: "大溪老街",
      short: "大溪老街",
      x: 77,
      y: 45,
      story: "老街店面的屋頂下藏著好多花紋。找找看，哪一家有彎彎的裝飾？",
      source:
        "https://travel.tycg.gov.tw/zh-tw/travel/attraction/414?OpBrowser=1",
    },
  },
  foods: {
    tofu: {
      name: "大溪豆干",
      story: "小小的豆子也能做成豆干。切成一片片，疊起來像積木！",
      source: "https://travel.tycg.gov.tw/zh-tw/travel/irresistible-souvenirs",
      image: "food-taoyuan",
    },
  },
} satisfies Guide;
