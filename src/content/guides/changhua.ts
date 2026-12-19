import type { Guide } from "../trips";
export default {
  places: {
    depot: {
      name: "彰化扇形車庫",
      short: "扇形車庫",
      x: 27,
      y: 55,
      story: "鐵軌像一把打開的扇子。車頭停在轉車臺上，就能轉向不同的車庫。",
      source: "https://www.tad.gov.tw/m1.aspx?id=A12-00401&sNo=0001016",
    },
    buddha: {
      name: "八卦山大佛",
      short: "八卦山大佛",
      x: 83,
      y: 30,
      story: "山上坐著一尊大佛。從高處往下看，山腳下的房子都變小了。",
      source: "https://www.trimt-nsa.gov.tw/zh-tw/attraction/15/",
    },
  },
  foods: {
    bawan: {
      name: "彰化肉圓",
      story: "半透明的外皮包著肉餡。淋上醬汁，還能看見裡面的餡嗎？",
      source:
        "https://obesity.chshb.gov.tw/snack_content01.aspx?mno=41&sno=162",
      image: "food-changhua",
    },
  },
} satisfies Guide;
