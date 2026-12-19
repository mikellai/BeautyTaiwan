import type { Guide } from "../trips";
export default {
  places: {
    lake: {
      name: "日月潭",
      short: "日月潭",
      x: 27,
      y: 51,
      story: "湖裡有座拉魯島。島的兩邊，一邊像太陽，另一邊像月亮。",
      source: "https://www.sunmoonlake.gov.tw/zh-tw/guides/ArticlesFull?a=32",
    },
    farm: {
      name: "清境農場",
      short: "清境農場",
      x: 75,
      y: 55,
      story: "山上的草地像一張綠毯子。綿羊低頭吃草，白白的背像一朵朵雲！",
      source: "https://travel.nantou.gov.tw/attractions/qingjing-farm/",
    },
  },
  foods: {
    tea: {
      name: "日月潭紅茶",
      story: "日月潭附近的魚池鄉有紅茶。茶湯透著光，像一顆橘紅色的寶石。",
      source: "https://www.sunmoonlake.gov.tw/zh-TW/Shop/Stores?a=45&id=205",
      image: "food-nantou",
    },
  },
} satisfies Guide;
