import type { Guide } from "../trips";
export default {
  places: {
    port: {
      name: "基隆港",
      short: "基隆港",
      x: 29,
      y: 24,
      labelY: 35,
      story: "大郵輪載著旅客來到基隆港。看看一排排的窗戶，像不像海上的大樓？",
      source:
        "https://www.motc.gov.tw/ch/app/news_list/view?id=14&module=news&serno=6177029a-1635-47d0-b8cc-cb7828ef214d",
    },
    zhengbin: {
      name: "正濱漁港",
      short: "正濱漁港",
      x: 73,
      y: 24,
      labelY: 35,
      story: "漁港旁的房子穿上彩色外衣。看看水面，找得到房子的倒影嗎？",
      source:
        "https://ocean.taiwan.gov.tw/web_media_main.aspx?guid=DF3D8461-06B4-4963-981B-C734F784DD40",
    },
    heping: {
      name: "和平島地質公園",
      short: "和平島",
      story: "海浪一次又一次拍打岸邊，石頭慢慢變了樣。找找看，哪一塊最像蘑菇？",
      source: "https://www.tad.gov.tw/m1.aspx?id=635&sno=0001016",
      x: 14,
      y: 50,
      labelY: 78,
    },
    marine: {
      name: "國立海洋科技博物館",
      short: "海科館",
      story:
        "八斗子附近有一座研究海洋科技的博物館。要是能搭小潛艇，你想去海底找什麼？",
      source: "https://www.nmmst.gov.tw/chhtml/contenttab/220/1598/486",
      x: 50,
      y: 49,
      labelY: 72,
    },
    battery: {
      name: "白米甕砲台",
      short: "白米甕砲台",
      story:
        "從高處看得見遠方的船，以前人們在這裡守護基隆港。猜猜看，船要從哪裡進港？",
      source: "https://travel.klcg.gov.tw/TourContent.aspx?n=7830&s=556",
      x: 83,
      y: 55,
      labelY: 78,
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
