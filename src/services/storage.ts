import { useEffect, useReducer, useState } from "react";
import { journey, type Book } from "../domain/journey";
import { isTrip } from "../content/trips";
import { defaults, initial, reducer, type Preferences } from "../domain/state";
import { achievements, stamped } from "../domain/achievements";

const legacy = "taiwan-adventure:progress:v1";
export const key = "taiwan-adventure:progress:v2";
function preferences(source?: Partial<Preferences>) {
  const result = { ...defaults };
  for (const k of Object.keys(defaults) as (keyof Preferences)[]) {
    if (typeof source?.[k] === "boolean") result[k] = source[k];
  }
  return result;
}
export function decode(raw: string) {
  const { schemaVersion, book, prefs } = JSON.parse(raw);
  if (
    ![1, 2].includes(schemaVersion) ||
    !book ||
    typeof book !== "object" ||
    Array.isArray(book)
  )
    throw Error("無法辨識的進度");
  let cleaned: Book = {};
  for (const [id, entry] of Object.entries(book as Book)) {
    if (!isTrip(id) || !entry) continue;
    const time =
      typeof entry.stamp === "number" &&
      Number.isSafeInteger(entry.stamp) &&
      entry.stamp > 0 &&
      entry.stamp <= 8.64e15
        ? entry.stamp
        : Date.now();
    for (const type of ["seen", "saved"] as const) {
      if (!Array.isArray(entry[type])) continue;
      for (const item of entry[type])
        cleaned = journey(cleaned, { id, time, type, item });
    }
    if (entry.won === true)
      cleaned = journey(cleaned, { id, time, type: "won" });
  }
  return { book: cleaned, prefs: preferences(prefs) };
}
export function writeSave(
  storage: Pick<Storage, "getItem" | "setItem" | "removeItem">,
  serialized: string,
) {
  try {
    if (storage.getItem(key) !== serialized) storage.setItem(key, serialized);
    storage.removeItem(legacy);
    return true;
  } catch {
    return false;
  }
}
function restore() {
  try {
    const raw = localStorage.getItem(key) ?? localStorage.getItem(legacy);
    return {
      ...(raw === null ? { book: {}, prefs: defaults } : decode(raw)),
      failed: false,
    };
  } catch {
    return { book: {}, prefs: defaults, failed: true };
  }
}
export function useSave() {
  const [start] = useState(restore);
  const [book, record] = useReducer(journey, start.book);
  const game = useReducer(reducer, { ...initial, ...start.prefs });
  const [failed, warn] = useState(start.failed);
  const { sound, voice, effects, music, still, ruby } = game[0];
  useEffect(() => {
    if (failed) return;
    try {
      const prefs = { sound, voice, effects, music, still, ruby };
      const badges = achievements(stamped(book))
        .filter((a) => a.earned)
        .map((a) => a.id);
      const serialized = JSON.stringify({
        schemaVersion: 2,
        book,
        prefs,
        badges,
      });
      if (!writeSave(localStorage, serialized)) warn(true);
    } catch {
      warn(true);
    }
  }, [book, sound, voice, effects, music, still, ruby, failed]);
  const update = game[1];
  useEffect(() => {
    function sync(event: StorageEvent) {
      if (event.key !== key || failed) return;
      try {
        const raw = localStorage.getItem(key);
        if (raw !== event.newValue) return;
        const data = raw === null ? { book: {}, prefs: defaults } : decode(raw);
        record({ type: "replace", book: data.book });
        update(data.prefs);
      } catch {
        warn(true);
      }
    }
    window.addEventListener("storage", sync);
    return () => window.removeEventListener("storage", sync);
  }, [failed, update]);
  function reset() {
    try {
      localStorage.removeItem(legacy);
      localStorage.removeItem(key);
    } catch {
      warn(true);
      return false;
    }
    record({ type: "reset" });
    warn(false);
    game[1]({ selected: null, zoom: 1 });
    return true;
  }
  return { game, journeyState: { book, record, failed, reset } };
}
