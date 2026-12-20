import type { Guide } from "../trips";
export default {
  places: {
    lake: {
      name: "日月潭",
      short: "日月潭",
      x: 27,
      y: 24,
      labelY: 38,
      story: "湖裡有座拉魯島。島的兩邊，一邊像太陽，另一邊像月亮。",
      source: "https://www.sunmoonlake.gov.tw/zh-tw/guides/ArticlesFull?a=32",
    },
    farm: {
      name: "清境農場",
      short: "清境農場",
      x: 77,
      y: 23,
      labelY: 38,
      story: "山上的草地像一張綠毯子。綿羊低頭吃草，白白的背像一朵朵雲！",
      source: "https://travel.nantou.gov.tw/attractions/qingjing-farm/",
    },
    xitou: {
      name: "溪頭自然教育園區",
      short: "溪頭",
      story:
        "溪頭的森林裡有個大學池，池上有一座彎彎的竹橋。橋和水裡的倒影合起來像什麼？",
      source:
        "https://travel.nantou.gov.tw/attractions/xitou-forest-recreational-center/",
      x: 14,
      y: 55,
      labelY: 78,
    },
    village: {
      name: "九族文化村",
      short: "九族文化村",
      story:
        "園區裡可以認識臺灣不同原住民族的傳統家屋。看看屋頂和牆壁，用了哪些不同的材料？",
      source:
        "https://travel.nantou.gov.tw/attractions/formosan-aboriginal-culture-village/",
      x: 83,
      y: 58,
      labelY: 79,
    },
    checheng: {
      name: "車埕火車站",
      short: "車埕車站",
      story:
        "火車沿著集集線開到最後一站，就到了車埕。這裡以前很忙，木頭也要搭火車去旅行！",
      source:
        "https://www.sunmoonlake.gov.tw/zh-tw/Attractions/Attractions?a=20&id=113",
      x: 45,
      y: 59,
      labelY: 79,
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
