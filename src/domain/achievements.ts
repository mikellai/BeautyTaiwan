import { land, type CountyId } from "../content/counties";
import type { Book } from "./journey";
export function stamped(book: Book) {
  return land.filter((a) => book[a.id]?.stamp).map((a) => a.id);
}
export function achievements(ids: readonly CountyId[]) {
  const earned = new Set(ids);
  const count = land.filter((a) => earned.has(a.id)).length;
  const islands = land.filter((a) => a.region === 4 && earned.has(a.id)).length;
  return [
    {
      id: "first",
      name: "探險新星",
      goal: "收集第一枚印章",
      value: count,
      target: 1,
    },
    {
      id: "five",
      name: "旅行小達人",
      goal: "收集五枚印章",
      value: count,
      target: 5,
    },
    {
      id: "islands",
      name: "跳島船長",
      goal: "集滿澎湖、金門、連江",
      value: islands,
      target: 3,
    },
    {
      id: "all",
      name: "環島冠軍",
      goal: "集滿全臺 22 枚印章",
      value: count,
      target: 22,
    },
  ].map((a) => ({
    ...a,
    earned: a.value >= a.target,
    progress: Math.min(a.value, a.target),
  }));
}
