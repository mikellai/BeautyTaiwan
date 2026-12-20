import type { Guide } from "../trips";
export default {
  places: {
    jiufen: {
      name: "九份老街",
      short: "九份老街",
      x: 22,
      y: 22,
      labelY: 38,
      story:
        "山坡上的房子一層疊著一層。沿著石階往上看，紅燈籠排成了長長的隊伍！",
      source: "https://newtaipei.travel/zh-tw/Attractions/Detail/109990",
    },
    shifen: {
      name: "十分老街",
      short: "十分老街",
      x: 78,
      y: 27,
      labelY: 39,
      story: "火車從兩排店家中間經過。抬頭找一找，哪一盞天燈飛得最高？",
      source: "https://newtaipei.travel/zh-tw/attractions/detail/110037",
    },
    yehliu: {
      name: "野柳地質公園",
      short: "野柳",
      story: "海水慢慢把砂岩雕成各種模樣。找找女王頭，哪裡像鼻子，哪裡像下巴？",
      source: "https://www.northguan-nsa.gov.tw/USER/article.aspx?SNo=04002756",
      x: 16,
      y: 53,
      labelY: 79,
    },
    fort: {
      name: "淡水紅毛城",
      short: "紅毛城",
      story:
        "淡水的山坡上有一座紅色城堡。想像從空中往下看，城堡的外牆圍成什麼形狀？",
      source:
        "https://www.tshs.ntpc.gov.tw/xmdoc/cont?sid=0L271521471889545285&xsmsid=0L271515544528923536",
      x: 49,
      y: 56,
      labelY: 79,
    },
    ceramics: {
      name: "新北市立鶯歌陶瓷博物館",
      short: "陶瓷博物館",
      story:
        "陶土在手裡軟軟的，放進窯裡燒過就變硬了。你想捏一個碗，還是一個花瓶？",
      source:
        "https://www.museum.ntpc.gov.tw/xmdoc/cont?sid=0G297836758185999261&xsmsid=0G275735901206394658",
      x: 85,
      y: 56,
      labelY: 81,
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
