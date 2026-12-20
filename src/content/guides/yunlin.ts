import type { Guide } from "../trips";
export default {
  places: {
    puppet: {
      name: "雲林布袋戲館",
      short: "布袋戲館",
      x: 50,
      y: 60,
      labelY: 81,
      story: "虎尾有一座布袋戲館。戲師的手藏在戲偶裡，讓它點頭又招手！",
      source: "https://lunbei.yunlin.gov.tw/News_Content.aspx?n=2685&s=615365",
    },
    sugar: {
      name: "虎尾糖廠",
      short: "虎尾糖廠",
      x: 25,
      y: 22,
      labelY: 37,
      story: "五分車是跑在窄窄鐵軌上的小火車。它把甘蔗送到糖廠做成糖。",
      source:
        "https://www.moea.gov.tw/mns/Populace/news/News.aspx?kind=1&menu_id=40&news_id=124795",
    },
    chaotian: {
      name: "北港朝天宮",
      short: "北港朝天宮",
      story:
        "北港的人們在這座廟裡祭拜媽祖。迎媽祖的日子，街上會響起熱鬧的鑼鼓聲！",
      source:
        "https://taiwangods.moi.gov.tw/Religious_Culture/html/Landscape/1_0011.aspx?i=57",
      x: 16,
      y: 58,
      labelY: 79,
    },
    tunnel: {
      name: "古坑綠色隧道",
      short: "綠色隧道",
      story:
        "兩旁的芒果樹把枝葉伸到路中央，搭起一條綠色隧道。陽光從樹葉間灑下來，像不像小星星？",
      source:
        "https://tour.yunlin.gov.tw/main/modules/MySpace/index.php?xmlid=1036755",
      x: 74,
      y: 23,
      labelY: 38,
    },
    xiluo: {
      name: "西螺延平老街",
      short: "延平老街",
      story:
        "西螺有名的醬油，是用豆子慢慢釀出來的。想像你在老街上，會聞到什麼香味？",
      source: "https://serv.gcis.nat.gov.tw/mainstreetbranding/map/detail/205",
      x: 84,
      y: 54,
      labelY: 78,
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
