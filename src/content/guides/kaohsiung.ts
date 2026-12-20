import type { Guide } from "../trips";
export default {
  places: {
    port: {
      name: "高雄港",
      short: "高雄港",
      x: 24,
      y: 23,
      labelY: 37,
      story: "貨船把一箱箱貨物運進高雄港。看看碼頭上的吊車，它的手臂好長！",
      source: "https://www.tad.gov.tw/m1.aspx?id=9351&sNo=0001121",
    },
    pier: {
      name: "駁二藝術特區",
      short: "駁二藝術區",
      x: 49,
      y: 56,
      labelY: 76,
      story: "以前存放貨物的倉庫，現在有藝術展覽。找找看，畫裡的機器人在哪裡？",
      source: "https://pier2.khcc.gov.tw/about",
    },
    zoo: {
      name: "壽山動物園",
      short: "壽山動物園",
      story:
        "壽山動物園替黑熊留下了可以攀爬的樹。找找看，黑熊胸前的白色花紋像什麼？",
      source: "https://zoo.kcg.gov.tw/zh-tw/news/66/",
      x: 85,
      y: 60,
      labelY: 80,
    },
    lighthouse: {
      name: "高雄燈塔",
      short: "高雄燈塔",
      story: "旗津的白色燈塔，也叫旗后燈塔。天黑時，燈光能幫海上的船辨認方向。",
      source: "https://www.tad.gov.tw/m1.aspx?id=A12-00183&sNo=0001016",
      x: 15,
      y: 54,
      labelY: 74,
    },
    meinong: {
      name: "美濃湖",
      short: "美濃湖",
      story:
        "美濃的人們築起堤岸，把水存起來灌溉農田。想一想，田裡的小苗為什麼需要水？",
      source: "https://khh-hakkatravel.kcg.gov.tw/meinong/",
      x: 72,
      y: 26,
      labelY: 39,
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
