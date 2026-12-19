// Rail paths and matching use the same endpoints on an 80-unit tile.
export const rails = [
  { name: "直軌", ends: ["west", "east"], d: "M0 40 H80" },
  { name: "彎軌", ends: ["west", "north"], d: "M0 80 Q80 80 80 0" },
  { name: "直立軌", ends: ["north", "south"], d: "M40 0 V80" },
] as const;
const needs = [
  ["west", "east"],
  ["west", "north"],
];
export function connects(slot: number, piece: number) {
  return (
    !!needs[slot] &&
    !!rails[piece] &&
    needs[slot].every((end, i) => end === rails[piece].ends[i])
  );
}
export function nextTarget(
  order: readonly number[],
  found: readonly number[],
  choice: number,
) {
  return !found.includes(choice) && order[found.length] === choice;
}
