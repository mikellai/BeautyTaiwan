import type { Guide } from "../trips";
export default {
  places: {
    scallion: {
      name: "三星青蔥文化館",
      short: "青蔥文化館",
      x: 23,
      y: 39,
      story: "三星鄉的文化館介紹青蔥。看一看，蔥白和蔥綠哪一段靠近泥土？",
      source: "https://travel.yilan.gov.tw/zh-tw/attraction/330/",
    },
    river: {
      name: "冬山河親水公園",
      short: "冬山河",
      x: 76,
      y: 48,
      story: "沿著河邊騎單車，能看見長長的河道。猜猜畫裡的小船要划到哪裡？",
      source: "https://www.tad.gov.tw/m1.aspx?id=241&sNo=0001106",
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
