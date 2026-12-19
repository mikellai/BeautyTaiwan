import type { Guide } from "../trips";
export default {
  places: {
    qinbi: {
      name: "芹壁聚落",
      short: "芹壁聚落",
      x: 21,
      y: 45,
      story: "北竿的芹壁有一排排石頭屋。房子順著山坡往上蓋，窗戶朝向大海。",
      source:
        "https://theme.matsu-nsa.gov.tw/beautiful_matsu_civilization3.html",
    },
    tunnel: {
      name: "北海坑道",
      short: "北海坑道",
      x: 79,
      y: 49,
      story: "南竿的北海坑道裡有水道。想像坐在小船上，抬頭就是岩石做的天花板！",
      source: "https://www.matsu-nsa.gov.tw/zh-TW/service/beihai-tunnel",
    },
  },
  foods: {
    bread: {
      name: "繼光餅",
      story: "圓圓的餅貼在爐裡烤。馬祖人還會把它剖開夾上配料，做成小漢堡！",
      source: "https://www.matsu-nsa.gov.tw/zh-TW/feature-food",
      image: "food-lienchiang",
    },
  },
} satisfies Guide;
