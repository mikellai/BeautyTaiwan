import type { Guide } from "../trips";
export default {
  places: {
    harbor: {
      name: "南寮漁港",
      short: "南寮漁港",
      x: 24,
      y: 25,
      labelY: 37,
      story: "海風吹過漁港，漁船在水上輕輕搖。圖裡的風箏往哪裡飛？",
      source: "https://kids.hccg.gov.tw/resources-detail.php?id=JCU1OSMh",
    },
    glass: {
      name: "新竹市玻璃工藝博物館",
      short: "玻璃博物館",
      x: 86,
      y: 56,
      labelY: 80,
      story: "新竹有許多製作玻璃的好手。想一想，透明的玻璃也能變成一朵花嗎？",
      source:
        "https://ea01.moeaea.gov.tw/e0408/energy-smartcity/page/stronghold/show.aspx?num=81",
    },
    zoo: {
      name: "新竹市立動物園",
      short: "新竹動物園",
      story:
        "新竹的動物園在爺爺奶奶小時候就有了。觀察動物走路的樣子，試著學牠走兩步！",
      source: "https://tourism.hccg.gov.tw/guide/attractions?item=3535",
      x: 14,
      y: 60,
      labelY: 81,
    },
    station: {
      name: "新竹火車站",
      short: "新竹車站",
      story: "抬頭看看車站的鐘樓。以前旅客還沒有手機，看看大鐘就知道幾點了！",
      source:
        "https://nchdb.boch.gov.tw/assets/overview/monument/19980623000001",
      x: 49,
      y: 56,
      labelY: 80,
    },
    grass: {
      name: "青青草原",
      short: "青青草原",
      story:
        "香山的草原鋪在起伏的山丘上。用手指沿著山坡畫一畫，什麼時候往上，什麼時候往下？",
      source: "https://tourism.hccg.gov.tw/guide/attractions?item=3592",
      x: 78,
      y: 25,
      labelY: 38,
    },
  },
  foods: {
    noodles: {
      name: "新竹米粉",
      story: "新竹的風能幫忙吹乾米粉。細細的米粉像一把白色的線！",
      source: "https://www.tad.gov.tw/m1.aspx?sNo=0027003",
      image: "food-hsinchu-city",
    },
  },
} satisfies Guide;
