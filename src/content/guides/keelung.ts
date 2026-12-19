import type { Guide } from "../trips";
export default {
  places: {
    port: {
      name: "基隆港",
      short: "基隆港",
      x: 24,
      y: 43,
      story: "大郵輪載著旅客來到基隆港。看看一排排的窗戶，像不像海上的大樓？",
      source:
        "https://www.motc.gov.tw/ch/app/news_list/view?id=14&module=news&serno=6177029a-1635-47d0-b8cc-cb7828ef214d",
    },
    zhengbin: {
      name: "正濱漁港",
      short: "正濱漁港",
      x: 76,
      y: 44,
      story: "漁港旁的房子穿上彩色外衣。看看水面，找得到房子的倒影嗎？",
      source:
        "https://ocean.taiwan.gov.tw/web_media_main.aspx?guid=DF3D8461-06B4-4963-981B-C734F784DD40",
    },
  },
  foods: {
    fishball: {
      name: "基隆魚丸",
      story: "魚肉打成魚漿，再做成圓圓的魚丸。白色的小丸子浮在湯裡！",
      source: "https://shop.mjac.moj.gov.tw/20/_pages/product/show.php?num=31",
      image: "food-keelung",
    },
  },
} satisfies Guide;
