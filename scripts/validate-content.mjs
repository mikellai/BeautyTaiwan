import { land } from "../src/content/counties.ts";
import map from "../src/content/map.json" with { type: "json" };
import assert from "node:assert/strict";
import { accessSync } from "node:fs";
assert.equal(land.length, 22);
assert.equal(new Set(land.map((a) => a.id)).size, 22);
assert.deepEqual(
  land.map((a) => a.code).sort(),
  Object.keys(map)
    .filter((x) => x !== "coast")
    .sort(),
);
for (const a of land) {
  assert.match(a.d, /^M[\d., MZ-]+Z$/);
  assert.ok(a.name && a.question);
  accessSync("public/media/" + a.art + ".webp");
}
console.log("已驗證 22 個縣市摘要、代碼、SVG 路徑及預覽插畫");
import { trips } from "../src/content/trips.ts";
import reading from "../src/content/reading.json" with { type: "json" };
assert.deepEqual(Object.keys(trips).sort(), land.map((area) => area.id).sort());
const all = Object.values(trips);
const placeCount = all.flatMap((t) => t.places).length;
const foodCount = all.flatMap((t) => t.foods).length;
assert.ok(placeCount === 110 && foodCount >= 28);
assert.equal(new Set(all.map((t) => t.game)).size, 22);
for (const [id, trip] of Object.entries(trips)) {
  const guide = (await import("../src/content/guides/" + id + ".ts")).default;
  assert.equal(land.find((area) => area.id === id)?.name, trip.name);
  accessSync("public/media/scenes/" + id + ".webp");
  accessSync("public/media/" + trip.stamp + ".webp");
  const classic = ["taipei", "pingtung", "chiayi-county"].includes(id);
  assert.ok(trip.places.length === 5);
  assert.ok(trip.foods.length >= (classic ? 3 : 1));
  for (const type of ["places", "foods"]) {
    assert.deepEqual([...trip[type]].sort(), Object.keys(guide[type]).sort());
    for (const item of Object.values(guide[type])) {
      assert.ok(
        item.name && item.story && new URL(item.source).protocol === "https:",
      );
      for (const char of item.story)
        if (/\p{Script=Han}/u.test(char)) assert.ok(reading[char], char);
      if (type === "places") {
        assert.ok(item.labelY > 0 && item.labelY < 100, item.name);
        assert.ok(item.x > 0 && item.x < 100 && item.y > 0 && item.y < 90);
      } else accessSync("public/media/scenes/" + item.image + ".webp");
    }
  }
}
console.log(
  "已驗證全臺 " +
    placeCount +
    " 個景點及 " +
    foodCount +
    " 個物產的資料、來源欄位、注音字表與素材",
);
for (const a of land) {
  const file = Object.hasOwn(trips, a.id)
    ? trips[a.id].stamp
    : "stamps/" + a.id;
  accessSync("public/media/" + file + ".webp");
}
for (const badge of ["first", "five", "islands", "all"])
  accessSync("public/media/awards/" + badge + ".webp");
console.log("已確認 22 枚印章圖樣和 4 枚徽章");

assert.equal(new Set(Object.values(trips).map((t) => t.stamp)).size, 22);
const visited = new Set();
let next = "taipei";
for (let i = 0; i < 22; i++) {
  assert.ok(!visited.has(next));
  visited.add(next);
  next = trips[next].next;
}
assert.equal(next, "taipei");
assert.deepEqual(
  new Set(Object.values(trips).map((t) => t.mode)),
  new Set(["puzzle", "pop", "match", "dart", "ring"]),
);
for (const icon of ["star", "shell", "sun", "milk", "unripe"])
  accessSync("public/media/games/" + icon + ".webp");
console.log("已驗證 22 個遊戲名稱、五種玩法及共用圖案");
