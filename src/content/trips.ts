export const trips = {
  "chiayi-county": {
    name: "嘉義縣",
    stamp: "train",
    game: "接鐵軌",
    next: "taipei",
    places: ["forest", "street", "bridge", "museum", "port"],
    foods: ["tea", "lunch", "oyster"],
  },
  taipei: {
    name: "臺北市",
    stamp: "tower",
    game: "比高低",
    next: "pingtung",
    places: ["tower", "zoo", "cable", "hill", "market"],
    foods: ["noodle", "bun", "egg"],
  },
  pingtung: {
    name: "屏東縣",
    stamp: "turtle",
    game: "海底攝影",
    next: "new-taipei",
    places: ["park", "light", "aquarium", "island", "bay"],
    foods: ["pork", "shrimp", "cocoa"],
  },
  "new-taipei": {
    name: "新北市",
    stamp: "stamps/new-taipei",
    game: "畫天燈",
    next: "keelung",
    places: ["jiufen", "shifen", "yehliu", "fort", "ceramics"],
    foods: ["taro"],
  },
  keelung: {
    name: "基隆市",
    stamp: "stamps/keelung",
    game: "小船靠岸",
    next: "taoyuan",
    places: ["port", "zhengbin", "heping", "marine", "battery"],
    foods: ["fishball"],
  },
  taoyuan: {
    name: "桃園市",
    stamp: "stamps/taoyuan",
    game: "找行李",
    next: "hsinchu-city",
    places: ["airport", "daxi", "shimen", "yongan", "hutou"],
    foods: ["tofu"],
  },
  "hsinchu-city": {
    name: "新竹市",
    stamp: "stamps/hsinchu-city",
    game: "拼彩窗",
    next: "hsinchu-county",
    places: ["harbor", "glass", "zoo", "station", "grass"],
    foods: ["noodles"],
  },
  "hsinchu-county": {
    name: "新竹縣",
    stamp: "stamps/hsinchu-county",
    game: "做擂茶",
    next: "miaoli",
    places: ["neiwan", "bridge", "leofoo", "hexing", "beipu"],
    foods: ["tea"],
  },
  miaoli: {
    name: "苗栗縣",
    stamp: "stamps/miaoli",
    game: "採草莓",
    next: "taichung",
    places: ["dahu", "bridge", "ranch", "wood", "shengxing"],
    foods: ["berry"],
  },
  taichung: {
    name: "臺中市",
    stamp: "stamps/taichung",
    game: "搖奶茶",
    next: "changhua",
    places: ["gaomei", "opera", "science", "bikeway", "wufeng"],
    foods: ["boba"],
  },
  changhua: {
    name: "彰化縣",
    stamp: "stamps/changhua",
    game: "轉車臺",
    next: "nantou",
    places: ["depot", "buddha", "lukang", "tianwei", "fangyuan"],
    foods: ["bawan"],
  },
  nantou: {
    name: "南投縣",
    stamp: "stamps/nantou",
    game: "剪羊毛",
    next: "yunlin",
    places: ["lake", "farm", "xitou", "village", "checheng"],
    foods: ["tea"],
  },
  yunlin: {
    name: "雲林縣",
    stamp: "stamps/yunlin",
    game: "學戲偶",
    next: "chiayi-city",
    places: ["puppet", "sugar", "chaotian", "tunnel", "xiluo"],
    foods: ["peanut"],
  },
  "chiayi-city": {
    name: "嘉義市",
    stamp: "stamps/chiayi-city",
    game: "做雞肉飯",
    next: "tainan",
    places: ["village", "rail", "sun", "lantan", "museum"],
    foods: ["turkey"],
  },
  tainan: {
    name: "臺南市",
    stamp: "stamps/tainan",
    game: "曬海鹽",
    next: "kaohsiung",
    places: ["salt", "tower", "anping", "chimei", "sicao"],
    foods: ["roll"],
  },
  kaohsiung: {
    name: "高雄市",
    stamp: "stamps/kaohsiung",
    game: "吊貨櫃",
    next: "yilan",
    places: ["port", "pier", "zoo", "lighthouse", "meinong"],
    foods: ["milk"],
  },
  yilan: {
    name: "宜蘭縣",
    stamp: "stamps/yilan",
    game: "種青蔥",
    next: "hualien",
    places: ["scallion", "river", "guishan", "arts", "forest"],
    foods: ["cake"],
  },
  hualien: {
    name: "花蓮縣",
    stamp: "stamps/hualien",
    game: "找鯨魚",
    next: "taitung",
    places: ["cliff", "beach", "liyu", "lintian", "shitiping"],
    foods: ["mochi"],
  },
  taitung: {
    name: "臺東縣",
    stamp: "stamps/taitung",
    game: "熱氣球",
    next: "penghu",
    places: ["luye", "bridge", "brown", "chulu", "green"],
    foods: ["fruit"],
  },
  penghu: {
    name: "澎湖縣",
    stamp: "stamps/penghu",
    game: "拼石滬",
    next: "kinmen",
    places: ["hearts", "basalt", "cross", "erkan", "fenggui"],
    foods: ["ice"],
  },
  kinmen: {
    name: "金門縣",
    stamp: "stamps/kinmen",
    game: "畫風獅爺",
    next: "lienchiang",
    places: ["village", "lion", "juguang", "zhaishan", "deyue"],
    foods: ["candy"],
  },
  lienchiang: {
    name: "連江縣",
    stamp: "stamps/lienchiang",
    game: "藍眼淚",
    next: "chiayi-county",
    places: ["qinbi", "tunnel", "daqiu", "dongyong", "iron"],
    foods: ["bread"],
  },
} as const;
export type TripId = keyof typeof trips;
export function isTrip(id?: string): id is TripId {
  return !!id && Object.hasOwn(trips, id);
}
export interface Spot {
  name: string;
  short: string;
  story: string;
  x: number;
  y: number;
  labelY: number;
  cardY?: number;
  source: string;
}
export interface Food {
  name: string;
  story: string;
  image: string;
  source: string;
}
export type Guide = {
  places: Record<string, Spot>;
  foods: Record<string, Food>;
};
