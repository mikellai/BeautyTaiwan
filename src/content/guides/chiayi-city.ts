import type { Guide } from "../trips";
export default {
  places: {
    village: {
      name: "檜意森活村",
      short: "檜意森活村",
      x: 24,
      y: 24,
      labelY: 37,
      story: "一棟棟木屋藏在老樹旁。這些日式房子留下了嘉義林業的故事。",
      source: "https://recreation.forest.gov.tw/Forestry/CP?typ_id=0900021",
    },
    rail: {
      name: "阿里山林業鐵路嘉義車庫園區",
      short: "嘉義車庫",
      x: 51,
      y: 54,
      labelY: 77,
      story:
        "火車也需要休息和修理。這裡以前是修理火車的地方，找找不同的車頭吧！",
      source: "https://afrch.forest.gov.tw/0000149",
    },
    sun: {
      name: "射日塔",
      short: "射日塔",
      story: "射日塔的外形來自阿里山的神木。看看塔身上長長的線條，像不像樹皮？",
      source: "https://www.tad.gov.tw/m1.aspx?id=8990&sNo=0001117",
      x: 84,
      y: 49,
      labelY: 72,
    },
    lantan: {
      name: "蘭潭水庫",
      short: "蘭潭水庫",
      story:
        "嘉義市東邊的蘭潭能把水存起來。想像一陣風吹過，水裡的倒影會怎麼動？",
      source: "https://www.wra.gov.tw/News_Content.aspx?n=3254&s=19380",
      x: 72,
      y: 23,
      labelY: 38,
    },
    museum: {
      name: "嘉義市立博物館",
      short: "市立博物館",
      story:
        "博物館把嘉義的老物件保存下來。假如要讓未來的孩子認識今天的生活，你想留下什麼？",
      source: "https://www.tad.gov.tw/m1.aspx?id=9550&sNo=0001016",
      x: 16,
      y: 51,
      labelY: 74,
    },
  },
  foods: {
    turkey: {
      name: "嘉義火雞肉飯",
      story: "把火雞肉撕成細絲，鋪在白飯上。香香的醬汁慢慢滲進飯裡。",
      source:
        "https://nit.immigration.gov.tw/Multicultural/Detail/76b0b0e4-7b4f-4954-be68-b5d9a3956f8e",
      image: "food-chiayi-city",
    },
  },
} satisfies Guide;
