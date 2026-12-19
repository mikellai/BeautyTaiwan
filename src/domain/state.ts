import { createContext, useContext, type Dispatch } from "react";
import type { Area } from "../content/counties";
export const defaults = {
  sound: true,
  voice: true,
  effects: true,
  music: false,
  still: false,
  ruby: true,
};
export type Preferences = typeof defaults;
export const initial = {
  ...defaults,
  selected: null as Area | null,

  zoom: 1,
};
export type State = typeof initial;
export function reducer(state: State, patch: Partial<State>) {
  return { ...state, ...patch };
}
export const Game = createContext<[State, Dispatch<Partial<State>>]>([
  initial,
  () => {},
]);
export const useGame = () => useContext(Game);
