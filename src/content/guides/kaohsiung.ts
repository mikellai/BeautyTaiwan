import type { Guide } from "../trips";
export default {
  places: {
    port: {
      name: "高雄港",
      short: "高雄港",
      x: 22,
      y: 45,
      story: "貨船把一箱箱貨物運進高雄港。看看碼頭上的吊車，它的手臂好長！",
      source: "https://www.tad.gov.tw/m1.aspx?id=9351&sNo=0001121",
    },
    pier: {
      name: "駁二藝術特區",
      short: "駁二藝術區",
      x: 79,
      y: 47,
      story: "以前存放貨物的倉庫，現在有藝術展覽。找找看，畫裡的機器人在哪裡？",
      source: "https://pier2.khcc.gov.tw/about",
    },
  },
  foods: {
    milk: {
      name: "木瓜牛奶",
      story: "六合夜市有香甜的木瓜牛奶。橘色的木瓜和白色的牛奶會變成什麼顏色？",
      source:
        "https://edbkcg-fs.kcg.gov.tw/News_Photo_Content.aspx?n=F9708F71674DF16E&s=5AF57ABB8DDD169C&sms=FC754D463CA180F5",
      image: "food-kaohsiung",
    },
  },
} satisfies Guide;
