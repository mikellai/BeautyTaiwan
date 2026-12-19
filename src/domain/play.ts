export function collect(found: number[], i: number, valid: readonly number[]) {
  return found.includes(i) || !valid.includes(i) ? found : [...found, i];
}
export const heights = [3, 1, 4] as const;
export function fly(level: number, index: number, step: 1 | -1) {
  const next = Math.max(0, Math.min(4, level + step));
  return { level: next, index: next === heights[index] ? index + 1 : index };
}
export const parts = ["披肩", "圍兜", "流蘇"] as const;
export type Painting = Partial<Record<(typeof parts)[number], string>>;
export function painted(colors: Painting) {
  return parts.every((p) => !!colors[p]);
}
export function rotate(position: number, dir: 1 | -1) {
  return (position + dir + 3) % 3;
}
