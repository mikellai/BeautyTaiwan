import type { Guide } from "../trips";
export default {
  places: {
    cliff: {
      name: "清水斷崖",
      short: "清水斷崖",
      x: 19,
      y: 22,
      labelY: 38,
      story: "高高的山壁直直落向太平洋。從山頂往下看，海水有好幾種藍色。",
      source: "https://www.taroko.gov.tw/ch/trailsAttractions/attractions/8",
    },
    beach: {
      name: "七星潭",
      short: "七星潭",
      x: 75,
      y: 24,
      labelY: 37,
      story: "名字裡有潭，這裡卻是海灣！海灘上鋪著大大小小的石頭。",
      source:
        "https://ocean.taiwan.gov.tw/web_media_main.aspx?guid=3001C0FF-FF61-465A-BD67-86ED4A487D85",
    },
    liyu: {
      name: "鯉魚潭",
      short: "鯉魚潭",
      story:
        "壽豐的山間藏著一座湖，名字叫鯉魚潭。山映在湖裡，哪一座山的山頂朝下呢？",
      source:
        "https://romantichakka.hakka.gov.tw/zh-TW/attraction/Spot?a=928&id=2238",
      x: 14,
      y: 61,
      labelY: 80,
    },
    lintian: {
      name: "林田山林業文化園區",
      short: "林田山",
      story:
        "以前伐木工人和家人在林田山生活。沿著木屋找找看，運送木頭的小車走哪條路？",
      source: "https://www.forest.gov.tw/0000221",
      x: 48,
      y: 54,
      labelY: 74,
    },
    shitiping: {
      name: "石梯坪",
      short: "石梯坪",
      story:
        "海邊的岩石上有一個個圓洞，叫做壺穴。雨水或海水留在裡面，就成了小水池！",
      source: "https://www.eastcoast-nsa.gov.tw/zh-tw/attractions/detail/12/",
      x: 83,
      y: 60,
      labelY: 80,
    },
  },
  foods: {
    mochi: {
      name: "花蓮麻糬",
      story: "麻糬摸起來軟軟的。切開圖裡的小圓球，裡面藏著紅豆餡！",
      source: "https://tour-hualien.hl.gov.tw/TourContent.aspx?n=117&s=933",
      image: "food-hualien",
    },
  },
} satisfies Guide;
