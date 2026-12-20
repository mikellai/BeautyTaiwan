import type { Guide } from "../trips";
export default {
  places: {
    luye: {
      name: "鹿野高臺",
      short: "鹿野高臺",
      x: 25,
      y: 18,
      labelY: 35,
      story:
        "鹿野高臺有一大片草地。熱氣球慢慢升高，山下的田變成一格一格的小方塊。",
      source: "https://www.erv-nsa.gov.tw/file/734/#page=1",
    },
    bridge: {
      name: "三仙台",
      short: "三仙台",
      x: 72,
      y: 25,
      labelY: 38,
      story: "海上的橋像一條起伏的長龍。它的名字叫八拱橋，連起海岸和小島。",
      source: "https://www.tad.gov.tw/m1.aspx?id=745&sNo=0001123",
    },
    brown: {
      name: "池上伯朗大道",
      short: "伯朗大道",
      story:
        "池上的稻田中間有一條筆直的小路。稻子成熟時，綠油油的田就換上金黃色的新衣！",
      source: "https://www.tad.gov.tw/m1.aspx?id=A12-00329&sNo=0001123",
      x: 50,
      y: 65,
      labelY: 81,
    },
    chulu: {
      name: "初鹿牧場",
      short: "初鹿牧場",
      story:
        "初鹿牧場的乳牛在草地上散步。看看牠們身上的黑白花紋，每一頭都一樣嗎？",
      source: "https://www.tad.gov.tw/m1.aspx?id=8227&sNo=0001016",
      x: 15,
      y: 60,
      labelY: 79,
    },
    green: {
      name: "綠島燈塔",
      short: "綠島燈塔",
      story:
        "海上天黑了，綠島燈塔會一閃一閃地發光。試著用手指比出連閃兩下的節奏！",
      source: "https://tour.taitung.gov.tw/zh-tw/attraction/details/377",
      x: 85,
      y: 54,
      labelY: 73,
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
