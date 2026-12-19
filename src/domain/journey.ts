import { createContext, useContext, type Dispatch } from "react";
import { trips, isTrip, type TripId } from "../content/trips";
import type { CountyId } from "../content/counties";
import { stamped } from "./achievements";
export interface Visit {
  seen: string[];
  saved: string[];
  won: boolean;
  stamp?: number;
}
export type Book = Partial<Record<CountyId, Visit>>;
export const empty: Visit = { seen: [], saved: [], won: false };
export type Event = {
  id: TripId;
  time: number;
  type: "seen" | "saved" | "won";
  item?: string;
};
export function journey(
  book: Book,
  e: Event | { type: "reset" } | { type: "replace"; book: Book },
): Book {
  if (e.type === "replace") return e.book;
  if (e.type === "reset") return {};
  if (!isTrip(e.id)) return book;
  const visit = { ...(book[e.id] ?? empty) };
  if (e.type === "won") visit.won = true;
  else {
    const valid: readonly string[] =
      trips[e.id][e.type === "seen" ? "places" : "foods"];
    if (!e.item || !valid.includes(e.item) || visit[e.type].includes(e.item))
      return book;
    visit[e.type] = [...visit[e.type], e.item];
  }
  if (visit.won && visit.seen.length >= 2) visit.stamp ??= e.time;
  return { ...book, [e.id]: visit };
}
export const Journey = createContext<{
  book: Book;
  record: Dispatch<Event>;
  reset: () => boolean;
  failed: boolean;
}>({ book: {}, record: () => {}, reset: () => false, failed: false });
export const useJourney = () => useContext(Journey);
export const total = (book: Book) => stamped(book).length;
