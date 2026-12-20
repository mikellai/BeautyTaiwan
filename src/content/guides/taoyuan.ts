import type { Guide } from "../trips";
export default {
  places: {
    airport: {
      name: "桃園國際機場",
      short: "桃園機場",
      x: 26,
      y: 19,
      labelY: 33,
      story:
        "飛機從跑道起飛，帶著旅客前往不同的國家。猜猜看，這架飛機要飛去哪裡？",
      source: "https://www.caa.gov.tw/RegularForeignFlight.aspx?a=2551&lang=1",
    },
    daxi: {
      name: "大溪老街",
      short: "大溪老街",
      x: 77,
      y: 23,
      labelY: 39,
      story: "老街店面的屋頂下藏著好多花紋。找找看，哪一家有彎彎的裝飾？",
      source:
        "https://travel.tycg.gov.tw/zh-tw/travel/attraction/414?OpBrowser=1",
    },
    shimen: {
      name: "石門水庫",
      short: "石門水庫",
      story:
        "大壩把河水攔住，山谷就像一個大水盆。下雨時存下的水，天晴時也能用！",
      source: "https://travel.tycg.gov.tw/zh-tw/travel/shihmen-reservoir-tour",
      x: 17,
      y: 56,
      labelY: 75,
    },
    yongan: {
      name: "永安漁港",
      short: "永安漁港",
      story:
        "觀海橋從漁港的一邊跨到另一邊。小船從橋下經過，站在橋上能看到哪一面呢？",
      source: "https://drivetaiwan.thb.gov.tw/tw/cp-3-307-d5ee0-1.html",
      x: 85,
      y: 61,
      labelY: 81,
    },
    hutou: {
      name: "虎頭山公園",
      short: "虎頭山",
      story:
        "樹梢間藏著好幾間小木屋。沿著步道走，想像自己也像小鳥一樣住在樹上！",
      source:
        "https://www.scenic.tycg.gov.tw/News_Content.aspx?n=9500&s=997271",
      x: 49,
      y: 56,
      labelY: 78,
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
