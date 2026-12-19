import type { Guide } from "../trips";
export default {
  places: {
    gaomei: {
      name: "高美濕地",
      short: "高美濕地",
      x: 22,
      y: 45,
      story: "夕陽把淺淺的水面染成金色。遠方一排風車，葉片像不像大大的手臂？",
      source: "https://travel.taichung.gov.tw/zh-tw/attractions/intro/1416",
    },
    opera: {
      name: "臺中國家歌劇院",
      short: "國家歌劇院",
      x: 78,
      y: 41,
      story: "這座劇院有會轉彎的牆。試著用手指沿著窗邊畫一條曲線！",
      source: "https://travel.taichung.gov.tw/file/1532/#page=20",
    },
  },
  foods: {
    boba: {
      name: "珍珠奶茶",
      story: "奶茶裡的珍珠可以吃！搖一搖，看看圓圓的粉圓跑到哪裡去了。",
      source: "https://www.economic.taichung.gov.tw/2288872/post",
      image: "food-taichung",
    },
  },
} satisfies Guide;
