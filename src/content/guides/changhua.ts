import type { Guide } from "../trips";
export default {
  places: {
    depot: {
      name: "彰化扇形車庫",
      short: "扇形車庫",
      x: 50,
      y: 54,
      labelY: 79,
      story: "鐵軌像一把打開的扇子。車頭停在轉車臺上，就能轉向不同的車庫。",
      source: "https://www.tad.gov.tw/m1.aspx?id=A12-00401&sNo=0001016",
    },
    buddha: {
      name: "八卦山大佛",
      short: "八卦山大佛",
      x: 28,
      y: 16,
      labelY: 34,
      story: "山上坐著一尊大佛。從高處往下看，山腳下的房子都變小了。",
      source: "https://www.trimt-nsa.gov.tw/zh-tw/attraction/15/",
    },
    lukang: {
      name: "鹿港老街",
      short: "鹿港老街",
      story:
        "從前商人在這條街上做買賣。沿著老街慢慢走，猜猜哪間店裡會飄出糕餅香？",
      source:
        "https://tourism.chcg.gov.tw/AttractionsContent.aspx?chk=a85eda86-370a-434e-b612-b04b3dc848ab&id=152&l=TW",
      x: 14,
      y: 57,
      labelY: 81,
    },
    tianwei: {
      name: "田尾公路花園",
      short: "田尾花園",
      story:
        "田尾的路旁有許多花園和苗圃。挑一種你喜歡的花，找找附近有沒有同色的花朵！",
      source:
        "https://tourism.chcg.gov.tw/AttractionsContent.aspx?chk=02d9d045-486c-4325-9d3c-a22b2aea5983&id=7",
      x: 84,
      y: 57,
      labelY: 79,
    },
    fangyuan: {
      name: "芳苑海空步道",
      short: "芳苑步道",
      story: "步道穿過海邊的紅樹林。退潮時，原本泡在水裡的泥地就露出來了！",
      source:
        "https://tourism.chcg.gov.tw/AttractionsContent.aspx?chk=c23fe166-038d-4c0b-9c13-e44354a69e3a&id=450&l=TW",
      x: 75,
      y: 25,
      labelY: 38,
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
