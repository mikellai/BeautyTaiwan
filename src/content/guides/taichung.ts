import type { Guide } from "../trips";
export default {
  places: {
    gaomei: {
      name: "高美濕地",
      short: "高美濕地",
      x: 26,
      y: 23,
      labelY: 39,
      story: "夕陽把淺淺的水面染成金色。遠方一排風車，葉片像不像大大的手臂？",
      source: "https://travel.taichung.gov.tw/zh-tw/attractions/intro/1416",
    },
    opera: {
      name: "臺中國家歌劇院",
      short: "國家歌劇院",
      x: 72,
      y: 22,
      labelY: 37,
      story: "這座劇院有會轉彎的牆。試著用手指沿著窗邊畫一條曲線！",
      source: "https://travel.taichung.gov.tw/file/1532/#page=20",
    },
    science: {
      name: "國立自然科學博物館",
      short: "科博館",
      story: "科博館裡能探索生命的故事。看看恐龍骨架，從頭到尾，哪一段最長呢？",
      source: "https://travel.taichung.gov.tw/zh-tw/Attractions/Intro/418/",
      x: 17,
      y: 55,
      labelY: 78,
    },
    bikeway: {
      name: "東豐自行車綠廊",
      short: "東豐綠廊",
      story:
        "以前火車走的路，現在換成自行車了。沿著綠廊騎一騎，還能找到老鐵道的痕跡！",
      source:
        "https://travel.taichung.gov.tw/zh-tw/Experience/CyclingTrip/3/%E6%9D%B1%E8%B1%90%E8%87%AA%E8%A1%8C%E8%BB%8A%E9%81%93",
      x: 49,
      y: 68,
      labelY: 82,
    },
    wufeng: {
      name: "霧峰林家宮保第園區",
      short: "霧峰林家",
      story:
        "霧峰林家以前住的大宅裡，還有一座戲臺。想像鑼鼓響起，你會坐在哪裡看戲？",
      source: "https://travel.taichung.gov.tw/zh-tw/Attractions/Intro/935/",
      x: 82,
      y: 52,
      labelY: 75,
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
