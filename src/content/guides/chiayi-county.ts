import type { Guide } from "../trips";
export default {
  places: {
    forest: {
      name: "阿里山國家森林遊樂區",
      short: "阿里山",
      x: 82,
      y: 21,
      story: "走上木棧道，兩旁是高大的檜木。張開雙手，你抱得住一棵大樹嗎？",
      source: "https://recreation.forest.gov.tw/Trail/RT?tr_id=094",
    },
    street: {
      name: "奮起湖老街",
      short: "奮起湖",
      x: 43,
      y: 46,
      story: "老街跟著山坡上上下下。聽，火車來了，便當也飄香了！",
      source: "https://www.ali-nsa.net/zh-tw/attractions/detail/157",
    },
    bridge: {
      name: "太平雲梯",
      short: "太平雲梯",
      x: 17,
      y: 22,
      story: "這座吊橋連起兩座山。看看橋下，白雲像不像軟軟的棉花？",
      source: "https://www.ali-nsa.net/zh-tw/attractions/detail/263",
    },
    museum: {
      name: "故宮南院",
      short: "故宮南院",
      x: 21,
      y: 71,
      story: "彎彎的屋頂像一道波浪。走進博物館，一起認識亞洲的藝術吧！",
      source: "https://south.npm.gov.tw/AboutUs/Info.htm",
    },
    port: {
      name: "東石漁人碼頭",
      short: "東石碼頭",
      x: 80,
      y: 77,
      story: "從山上來到海邊，漁船停在港裡。附近的海上還有養蚵的蚵棚呢！",
      source: "https://ezgo.ardswc.gov.tw/theme/fishery/",
    },
  },
  foods: {
    tea: {
      name: "阿里山高山茶",
      image: "food0",
      story: "山上的茶樹常常遇到雲霧。嫩葉做成茶，泡出清香的茶湯。",
      source: "https://www.ali-nsa.net/zh-tw/explore/local-flavors",
    },
    lunch: {
      name: "奮起湖便當",
      image: "food1",
      story: "以前旅人在這裡休息吃飯。打開便當盒，你找到雞蛋了嗎？",
      source: "https://www.ali-nsa.net/zh-tw/explore/local-flavors",
    },
    oyster: {
      name: "東石鮮蚵",
      image: "food2",
      story: "蚵也叫牡蠣。粗粗的硬殼裡，藏著軟軟的身體。",
      source: "https://ezgo.ardswc.gov.tw/theme/fishery/",
    },
  },
} satisfies Guide;
