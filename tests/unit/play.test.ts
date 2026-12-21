import { test, expect } from "vitest";
import {
  puzzle,
  swap,
  adjacent,
  matches,
  fresh,
  refill,
  suggestion,
  points,
  power,
} from "../../src/domain/arcade";
test("拼圖沒有預先就位的拼片，提示能完成兩關", () => {
  for (const n of [9, 12]) {
    let board = puzzle(n);
    expect(new Set(board).size).toBe(n);
    expect(board.every((p, i) => p !== i)).toBe(true);
    for (let i = 0; i < n - 1; i++) board = swap(board, i, board.indexOf(i));
    expect(board.every((p, i) => p === i)).toBe(true);
  }
});
test("三消不跨行、交叉只算一次、掉落保留順序", () => {
  expect(adjacent(4, 5)).toBe(false);
  const board = Array.from({ length: 25 }, (_, i) => i);
  board[3] = board[4] = 5;
  expect(matches(board).size).toBe(0);
  for (const i of [7, 11, 13, 17]) board[i] = 12;
  const found = matches(board);
  expect(found.size).toBe(5);
  const next = refill(board, found, 5);
  expect(next[17]).toBe(2);
  expect(next[22]).toBe(22);
});
test("兩種棋盤皆無初始連線且提示可以消除", () => {
  for (let i = 0; i < 100; i++) {
    const board = fresh(4 + (i % 2)),
      [a, b] = suggestion(board);
    expect(matches(board).size).toBe(0);
    expect(adjacent(a, b)).toBe(true);
    expect(matches(swap(board, a, b)).size).toBeGreaterThanOrEqual(3);
  }
});
test("飛鏢依落點給分，越遠的套圈需要越大力", () => {
  expect([0, 15, 25, 31].map((v) => points(v, 0, 30))).toEqual([3, 2, 1, 0]);
  expect(points(22, 22, 30)).toBe(0);
  expect([0, 1, 2].map(power)).toEqual([80, 50, 20]);
});
