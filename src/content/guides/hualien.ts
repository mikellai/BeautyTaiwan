import type { Guide } from "../trips";
export default {
  places: {
    cliff: {
      name: "清水斷崖",
      short: "清水斷崖",
      x: 21,
      y: 39,
      story: "高高的山壁直直落向太平洋。從山頂往下看，海水有好幾種藍色。",
      source: "https://www.taroko.gov.tw/ch/trailsAttractions/attractions/8",
    },
    beach: {
      name: "七星潭",
      short: "七星潭",
      x: 78,
      y: 58,
      story: "名字裡有潭，這裡卻是海灣！海灘上鋪著大大小小的石頭。",
      source:
        "https://ocean.taiwan.gov.tw/web_media_main.aspx?guid=3001C0FF-FF61-465A-BD67-86ED4A487D85",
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
