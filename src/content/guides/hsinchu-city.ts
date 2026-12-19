import type { Guide } from "../trips";
export default {
  places: {
    harbor: {
      name: "南寮漁港",
      short: "南寮漁港",
      x: 24,
      y: 48,
      story: "海風吹過漁港，漁船在水上輕輕搖。圖裡的風箏往哪裡飛？",
      source: "https://kids.hccg.gov.tw/resources-detail.php?id=JCU1OSMh",
    },
    glass: {
      name: "新竹市玻璃工藝博物館",
      short: "玻璃博物館",
      x: 79,
      y: 38,
      story: "新竹有許多製作玻璃的好手。想一想，透明的玻璃也能變成一朵花嗎？",
      source:
        "https://ea01.moeaea.gov.tw/e0408/energy-smartcity/page/stronghold/show.aspx?num=81",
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
