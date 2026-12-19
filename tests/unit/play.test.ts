import { test, expect } from "vitest";
import { collect, painted, fly, rotate } from "../../src/domain/play";
test("找錯或重複點選不增加數量", () => {
  const valid = [0, 3, 4],
    first = collect([], 3, valid);
  expect(collect(first, 3, valid)).toBe(first);
  expect(collect(first, 2, valid)).toBe(first);
  expect(collect(first, 4, valid)).toEqual([3, 4]);
});
test("熱氣球有上下限，按順序才算到達", () => {
  expect(fly(0, 0, -1)).toEqual({ level: 0, index: 0 });
  expect(fly(4, 1, 1)).toEqual({ level: 4, index: 1 });
  let state = { level: 0, index: 0 };
  for (const step of [1, 1, 1, -1, -1, 1, 1, 1] as const)
    state = fly(state.level, state.index, step);
  expect(state).toEqual({ level: 4, index: 3 });
});
test("轉車臺可以往兩個方向循環", () => {
  expect(rotate(0, -1)).toBe(2);
  expect(rotate(2, 1)).toBe(0);
});
test("風獅爺三區均有顏色才能完成", () => {
  const two = { 披肩: "red", 流蘇: "blue" };
  expect(painted(two)).toBe(false);
  expect(painted({ ...two, 披肩: "green" })).toBe(false);
  expect(painted({ ...two, 圍兜: "green" })).toBe(true);
});
