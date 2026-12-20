import type { Guide } from "../trips";
export default {
  places: {
    scallion: {
      name: "三星青蔥文化館",
      short: "青蔥文化館",
      x: 26,
      y: 23,
      labelY: 39,
      story: "三星鄉的文化館介紹青蔥。看一看，蔥白和蔥綠哪一段靠近泥土？",
      source: "https://travel.yilan.gov.tw/zh-tw/attraction/330/",
    },
    river: {
      name: "冬山河親水公園",
      short: "冬山河",
      x: 84,
      y: 55,
      labelY: 80,
      story: "沿著河邊騎單車，能看見長長的河道。猜猜畫裡的小船要划到哪裡？",
      source: "https://www.tad.gov.tw/m1.aspx?id=241&sNo=0001106",
    },
    guishan: {
      name: "龜山島",
      short: "龜山島",
      story:
        "宜蘭外海有一座火山島，遠看像一隻大烏龜。你能指出烏龜的頭和背上的殼在哪裡嗎？",
      source: "https://travel.yilan.gov.tw/zh-tw/attraction/348/",
      x: 75,
      y: 19,
      labelY: 34,
    },
    arts: {
      name: "國立傳統藝術中心宜蘭傳藝園區",
      short: "宜蘭傳藝",
      story:
        "走進傳藝園區，能看到捏麵人和布袋戲偶。想像手裡有一團彩色麵糰，你想捏出誰？",
      source: "https://travel.yilan.gov.tw/zh-tw/attraction/231/",
      x: 51,
      y: 52,
      labelY: 76,
    },
    forest: {
      name: "羅東林業文化園區",
      short: "羅東林場",
      story:
        "以前山裡運來的木頭，會先放進貯木池。看看浮在水面上的木頭，像不像排隊的小船？",
      source: "https://travel.yilan.gov.tw/zh-tw/attraction/426/",
      x: 14,
      y: 58,
      labelY: 78,
    },
  },
  foods: {
    cake: {
      name: "三星蔥油餅",
      story: "麵皮裡藏著切碎的青蔥。煎到金黃，還看得到綠色的小蔥花！",
      source:
        "https://shop.mjac.moj.gov.tw/19/_pages/product/wforward.php?product=31",
      image: "food-yilan",
    },
  },
} satisfies Guide;
