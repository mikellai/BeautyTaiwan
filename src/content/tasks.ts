import type { TripId } from "./trips";
export type NewId = Exclude<TripId, "taipei" | "chiayi-county" | "pingtung">;
type Step = readonly [string, string];
export type Steps = {
  type: "steps";
  hint: string;
  steps: readonly [Step, Step, Step];
};
export type Task =
  | Steps
  | {
      type: "dock" | "glass" | "weir";
      hint: string;
      piece: string;
      target: string;
    }
  | {
      type:
        | "lantern"
        | "bags"
        | "berry"
        | "train"
        | "sheep"
        | "whale"
        | "balloon"
        | "lion"
        | "glow";
      hint: string;
    };
export const tasks = {
  "new-taipei": { type: "lantern", hint: "挑一個圖案，再把天燈掛上故事牆。" },
  keelung: {
    type: "dock",
    hint: "先選一艘船，再點相同圖案的碼頭。",
    piece: "小船",
    target: "碼頭",
  },
  taoyuan: { type: "bags", hint: "看登機牌，找出三件掛著相同圖案的行李。" },
  "hsinchu-city": {
    type: "glass",
    hint: "先選彩色玻璃，再點形狀相同的窗格。",
    piece: "玻璃",
    target: "窗格",
  },
  "hsinchu-county": {
    type: "steps",
    hint: "先放材料，再用木棒磨細，最後加水。",
    steps: [
      ["放材料", "scenes/food-yunlin"],
      ["磨細", "games/stick"],
      ["沖泡", "games/water"],
    ],
  },
  miaoli: { type: "berry", hint: "找三顆成熟草莓，果實上有小花記號。" },
  taichung: {
    type: "steps",
    hint: "照著點單，依序加入珍珠、茶和牛奶。",
    steps: [
      ["加珍珠", "games/pearl"],
      ["倒茶", "scenes/food-nantou"],
      ["加牛奶", "games/milk"],
    ],
  },
  changhua: { type: "train", hint: "轉動中間的鐵軌，對準有星星的車庫再入庫。" },
  nantou: { type: "sheep", hint: "找出羊背上三團蓬鬆的羊毛，點一下剪下來。" },
  yunlin: {
    type: "steps",
    hint: "看戲偶示範，跟著招手、點頭、鞠躬。",
    steps: [
      ["招手", "wave"],
      ["點頭", "think"],
      ["鞠躬", "point"],
    ],
  },
  "chiayi-city": {
    type: "steps",
    hint: "先盛飯，接著鋪上火雞肉，最後淋醬。",
    steps: [
      ["盛飯", "games/rice"],
      ["鋪肉", "stamps/chiayi-city"],
      ["淋醬", "games/sauce"],
    ],
  },
  tainan: {
    type: "steps",
    hint: "先引海水，讓太陽曬乾水分，再收鹽。",
    steps: [
      ["引海水", "games/water"],
      ["曬太陽", "games/sun"],
      ["收鹽", "stamps/tainan"],
    ],
  },
  kaohsiung: {
    type: "dock",
    hint: "點貨櫃，再點相同圖案的位置，讓吊車搬過去。",
    piece: "貨櫃",
    target: "貨位",
  },
  yilan: {
    type: "steps",
    hint: "先種蔥，再澆水，長大就能採收了。",
    steps: [
      ["種蔥", "games/sprout"],
      ["澆水", "games/can"],
      ["採收", "stamps/yilan"],
    ],
  },
  hualien: { type: "whale", hint: "觀察海面，找出鯨魚噴氣、水花和尾鰭。" },
  taitung: {
    type: "balloon",
    hint: "用上下箭頭移動熱氣球，依序停在三個目標高度。",
  },
  penghu: {
    type: "weir",
    hint: "挑一段石牆，放進彎度相同的缺口，拼出兩顆心。",
    piece: "石牆",
    target: "缺口",
  },
  kinmen: { type: "lion", hint: "選顏色，幫風獅爺的披肩、圍兜和流蘇上色。" },
  lienchiang: {
    type: "glow",
    hint: "跟著數字，依序點亮三處波紋，看看藍眼淚！",
  },
} as const satisfies Record<NewId, Task>;
