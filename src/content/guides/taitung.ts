import type { Guide } from "../trips";
export default {
  places: {
    luye: {
      name: "鹿野高臺",
      short: "鹿野高臺",
      x: 23,
      y: 31,
      story:
        "鹿野高臺有一大片草地。熱氣球慢慢升高，山下的田變成一格一格的小方塊。",
      source: "https://www.erv-nsa.gov.tw/file/734/#page=1",
    },
    bridge: {
      name: "三仙台",
      short: "三仙台",
      x: 77,
      y: 49,
      story: "海上的橋像一條起伏的長龍。它的名字叫八拱橋，連起海岸和小島。",
      source: "https://www.tad.gov.tw/m1.aspx?id=745&sNo=0001123",
    },
  },
  foods: {
    fruit: {
      name: "臺東釋迦",
      story: "釋迦外面一塊一塊的，裡面是白色果肉。找找藏在裡面的黑色種子！",
      source: "https://fae.moa.gov.tw/map/food_item.php?id=142",
      image: "food-taitung",
    },
  },
} satisfies Guide;
