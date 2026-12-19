import { it, expect } from "vitest";
import { land } from "../../src/content/counties";
import { journey, type Book, total } from "../../src/domain/journey";
import { achievements } from "../../src/domain/achievements";
import { decode, writeSave } from "../../src/services/storage";
it("先玩再逛，重複點選與美食都不算第二個景點", () => {
  let book: Book = {};
  const id = "taipei";
  book = journey(book, { id, time: 1, type: "won" });
  for (const item of ["tower", "tower", "missing"])
    book = journey(book, { id, type: "seen", time: 2, item });
  book = journey(book, { id, type: "saved", time: 3, item: "bun" });
  expect(total(book)).toBe(0);
  book = journey(book, { id, type: "seen", time: 4, item: "zoo" });
  expect(journey(book, { id, type: "won", time: 5 })[id]?.stamp).toBe(4);
});
it("先逛再玩，集滿時才發章", () => {
  let book: Book = {};
  const id = "pingtung";
  for (const item of ["park", "bay"])
    book = journey(book, { id, type: "seen", time: 1, item });
  expect(total(book)).toBe(0);
  expect(total(journey(book, { id, type: "won", time: 2 }))).toBe(1);
});
it("驗證 1 / 5 / 22 門檻與離島條件，重複不算", () => {
  const ids = land.map((a) => a.id);
  const unlocked = (n: number) =>
    achievements(ids.slice(0, n))
      .filter((a) => a.earned)
      .map((a) => a.id);
  expect(unlocked(0)).toEqual([]);
  expect(unlocked(1)).toEqual(["first"]);
  expect(unlocked(4)).toEqual(["first"]);
  expect(unlocked(5)).toEqual(["first", "five"]);
  expect(unlocked(21)).toEqual(["first", "five"]);
  expect(unlocked(22)).toEqual(["first", "five", "islands", "all"]);
  expect(achievements(["kinmen", "penghu", "kinmen"])[2].earned).toBe(false);
  expect(achievements(["kinmen", "penghu", "lienchiang"])[2].earned).toBe(true);
});
it("保留舊時間，移除錯誤 ID，從有效進度重新計算章", () => {
  const visit = {
    seen: ["park", "park", "light", "wrong"],
    won: true,
    stamp: 123,
    saved: ["pork", "xxx"],
  };
  const { book, prefs } = decode(
    JSON.stringify({
      schemaVersion: 1,
      book: { pingtung: visit, taipei: visit, unknown: visit },
    }),
  );
  expect(book.pingtung).toEqual({
    seen: ["park", "light"],
    won: true,
    saved: ["pork"],
    stamp: 123,
  });
  expect(book.taipei?.stamp).toBeUndefined();
  expect(Object.keys(book)).toHaveLength(2);
  expect(prefs.music).toBe(false);
});
it("拒絕損壞資料與未知格式", () => {
  for (const value of ["{", "null", "{}", '{"schemaVersion":22,"book":{}}'])
    expect(() => decode(value)).toThrow();
});

it("儲存被拒時保留舊存檔，新版本寫入成功後才移除", () => {
  const calls: string[] = [];
  const storage = {
    getItem: () => null,
    setItem: () => {
      throw new Error("quota");
    },
    removeItem: (key: string) => calls.push(key),
  };
  expect(writeSave(storage, "{}")).toBe(false);
  expect(calls).toEqual([]);
  expect(
    writeSave(
      {
        ...storage,
        setItem: (key) => {
          calls.push(key);
        },
      },
      "{}",
    ),
  ).toBe(true);
  expect(calls).toEqual([
    "taiwan-adventure:progress:v2",
    "taiwan-adventure:progress:v1",
  ]);
});
