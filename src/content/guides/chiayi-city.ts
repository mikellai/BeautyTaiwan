import type { Guide } from "../trips";
export default {
  places: {
    village: {
      name: "檜意森活村",
      short: "檜意森活村",
      x: 24,
      y: 43,
      story: "一棟棟木屋藏在老樹旁。這些日式房子留下了嘉義林業的故事。",
      source: "https://recreation.forest.gov.tw/Forestry/CP?typ_id=0900021",
    },
    rail: {
      name: "阿里山林業鐵路嘉義車庫園區",
      short: "嘉義車庫",
      x: 76,
      y: 46,
      story:
        "火車也需要休息和修理。這裡以前是修理火車的地方，找找不同的車頭吧！",
      source: "https://afrch.forest.gov.tw/0000149",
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
