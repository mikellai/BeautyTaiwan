import type { Guide } from "../trips";
export default {
  places: {
    jiufen: {
      name: "九份老街",
      short: "九份老街",
      x: 22,
      y: 45,
      story:
        "山坡上的房子一層疊著一層。沿著石階往上看，紅燈籠排成了長長的隊伍！",
      source: "https://newtaipei.travel/zh-tw/Attractions/Detail/109990",
    },
    shifen: {
      name: "十分老街",
      short: "十分老街",
      x: 81,
      y: 49,
      story: "火車從兩排店家中間經過。抬頭找一找，哪一盞天燈飛得最高？",
      source: "https://newtaipei.travel/zh-tw/attractions/detail/110037",
    },
  },
  foods: {
    taro: {
      name: "九份芋圓",
      story: "紫色的芋圓躲在甜湯裡。用湯匙撈一撈，還有什麼顏色？",
      source: "https://newtaipei.travel/zh-tw/shop/detail/206796",
      image: "food-new-taipei",
    },
  },
} satisfies Guide;
