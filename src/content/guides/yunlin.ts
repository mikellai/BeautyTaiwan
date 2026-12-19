import type { Guide } from "../trips";
export default {
  places: {
    puppet: {
      name: "雲林布袋戲館",
      short: "布袋戲館",
      x: 22,
      y: 46,
      story: "虎尾有一座布袋戲館。戲師的手藏在戲偶裡，讓它點頭又招手！",
      source: "https://lunbei.yunlin.gov.tw/News_Content.aspx?n=2685&s=615365",
    },
    sugar: {
      name: "虎尾糖廠",
      short: "虎尾糖廠",
      x: 75,
      y: 48,
      story: "五分車是跑在窄窄鐵軌上的小火車。它把甘蔗送到糖廠做成糖。",
      source:
        "https://www.moea.gov.tw/mns/Populace/news/News.aspx?kind=1&menu_id=40&news_id=124795",
    },
  },
  foods: {
    peanut: {
      name: "雲林花生",
      story: "元長鄉種了好多花生。剝開硬硬的殼，裡面躲著幾顆花生呢？",
      source: "https://fae.moa.gov.tw/map/food_item.php?id=121&type=AS02",
      image: "food-yunlin",
    },
  },
} satisfies Guide;
