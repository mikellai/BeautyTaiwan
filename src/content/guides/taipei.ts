import type { Guide } from "../trips";
export default {
  places: {
    tower: {
      name: "台北 101",
      short: "台北 101",
      x: 15,
      y: 25,
      story: "搭電梯到觀景台，看看腳下的城市。馬路上的車子變得像小玩具！",
      source: "https://www.travel.taipei/zh-tw/attraction/details/217",
    },
    zoo: {
      name: "臺北市立動物園",
      short: "動物園",
      x: 80,
      y: 73,
      story: "大貓熊的耳朵和眼睛旁邊都是黑色的。你看到牠手上的竹子了嗎？",
      source: "https://funpass.travel.taipei/product/info/v9VB",
    },
    cable: {
      name: "貓空纜車",
      short: "貓空纜車",
      x: 78,
      y: 23,
      story: "車廂吊在長長的纜線上。從空中往下看，山坡上的茶園像綠色地毯。",
      source: "https://www.travel.taipei/zh-tw/news/details/67321",
    },
    hill: {
      name: "象山",
      short: "象山",
      x: 43,
      y: 19,
      story: "象山是四獸山的一員。沿著步道往上走，找找遠方的台北一零一！",
      source: "https://travel.taipei/zh-tw/news/details/68504",
    },
    market: {
      name: "士林夜市",
      short: "士林夜市",
      x: 18,
      y: 70,
      story: "夜市裡有好多小吃。有的攤子煎蚵仔煎，有的攤子烤香腸！",
      source: "https://www.travel.taipei/zh-tw/attraction/details/1536",
    },
  },
  foods: {
    noodle: {
      name: "牛肉麵",
      image: "food3",
      story: "紅燒牛肉麵的湯是深褐色的。找一找，麵條躲在哪裡？",
      source: "https://www.travel.taipei/file/2809/#page=27",
    },
    bun: {
      name: "胡椒餅",
      image: "food4",
      story: "圓圓的餅上有芝麻。打開酥脆的外皮，裡面有蔥和肉餡！",
      source: "https://www.tad.gov.tw/m1.aspx?sNo=0000072",
    },
    egg: {
      name: "蚵仔煎",
      image: "food5",
      story: "鮮蚵和雞蛋一起煎，再淋上醬汁。你看到了哪幾種顏色？",
      source: "https://www.travel.taipei/zh-tw/attraction/details/1536",
    },
  },
} satisfies Guide;
