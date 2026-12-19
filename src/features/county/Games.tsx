import { createElement } from "react";
import { Adventure } from "./Adventures";
import { tasks } from "../../content/tasks";
import { useState, useRef, type PointerEvent } from "react";
import { Camera, Check, RotateCcw, TrainFront, ArrowUp } from "lucide-react";
import { art } from "../../services/media";
import type { TripId } from "../../content/trips";
import { Listen } from "../../components/UI";
type Props = { win: () => void; hint: (text: string) => void; done: boolean };
import { rails, connects, nextTarget } from "../../domain/missions";
const shapes = rails.map((r) => r.d);
const names = rails.map((r) => r.name);
function Rail({ d }: { d: string }) {
  return (
    <g fill="none">
      <path d={d} stroke="#854923" strokeWidth="34" strokeDasharray="6 8" />
      <path d={d} stroke="#423c39" strokeWidth="24" />
      <path d={d} stroke="#eff5ed" strokeWidth="20" />
      <path d={d} stroke="#946743" strokeWidth="13" />
    </g>
  );
}
function Railway({ win, hint, done }: Props) {
  const [pick, choose] = useState<number>();
  const [filled, fill] = useState<number[]>([]);
  const dragged = useRef(false);
  const drag = useRef<{ x: number; y: number; index: number } | null>(null);
  function place(slot: number, piece = pick) {
    if (done || filled.includes(slot)) return;
    if (piece === undefined) return hint("先選下面的軌道，再點缺口。");
    if (!connects(slot, piece))
      return hint(
        slot === 0
          ? "兩邊一樣高，試試橫著的直軌！"
          : "往上轉個彎，找找彎彎的軌道！",
      );
    fill([...filled, slot]);
    choose(undefined);
    hint(filled.length ? "接好了，按下發車吧！" : "接對了！還有一個缺口。");
  }
  function drop(e: PointerEvent) {
    const start = drag.current;
    drag.current = null;
    if (!start || Math.hypot(start.x - e.clientX, start.y - e.clientY) < 8)
      return;
    dragged.current = true;
    const slot = document
      .elementFromPoint(e.clientX, e.clientY)
      ?.closest<HTMLElement>("[data-slot]");
    if (slot) place(Number(slot.dataset.slot), start.index);
  }
  return (
    <>
      <div className="railboard">
        <svg viewBox="0 0 520 220" aria-hidden="true">
          <Rail d="M0 160 H130 M210 160 H330 M410 80 V0" />
          {[0, 1].map((i) => (
            <g
              key={i}
              transform={i ? "translate(330 80)" : "translate(130 120)"}
            >
              {filled.includes(i) ? (
                <Rail d={shapes[i]} />
              ) : (
                <path
                  d={shapes[i]}
                  stroke="#895229"
                  strokeWidth="8"
                  fill="none"
                  strokeDasharray="8 6"
                />
              )}
            </g>
          ))}
        </svg>
        {[0, 1].map((i) => (
          <button
            key={i}
            className="gap"
            data-slot={i}
            aria-label={"缺口" + (i + 1)}
            disabled={filled.includes(i)}
            onClick={() => place(i)}
            style={{
              left: i ? "71.15%" : "32.7%",
              top: i ? "54.55%" : "72.73%",
            }}
          >
            {filled.includes(i) ? null : i + 1}
          </button>
        ))}
        <img
          className={"engine " + (done ? "away" : "")}
          src={art("train")}
          alt="紅色小火車"
        />
        <img className="wood" src={art("trees")} alt="" />
        <img className="wood right" src={art("trees")} alt="" />
        <b>終點</b>
      </div>
      <div className="pieces">
        {[1, 2, 0].map((i) => (
          <button
            key={i}
            aria-label={names[i]}
            disabled={filled.includes(i) || done}
            aria-pressed={pick === i}
            onPointerDown={(e) => {
              dragged.current = false;
              drag.current = { x: e.clientX, y: e.clientY, index: i };
              e.currentTarget.setPointerCapture(e.pointerId);
            }}
            onPointerCancel={() => (drag.current = null)}
            onPointerUp={drop}
            onClick={(e) => {
              if (dragged.current && e.detail) return;
              if (!filled.includes(i)) {
                choose(i);
                hint("選了" + names[i] + "，點一個缺口。");
              }
            }}
          >
            <svg viewBox="-6 -6 92 92">
              <Rail d={shapes[i]} />
            </svg>
          </button>
        ))}
        <button
          className="primary"
          disabled={filled.length !== 2 || done}
          onClick={win}
        >
          <TrainFront />
          發車
        </button>
      </div>
    </>
  );
}
function Towers({ win, hint, done }: Props) {
  const [levels, set] = useState<number[]>([]);
  const n = levels.length;
  return (
    <div className="buildings">
      {[1, 2, 0].map((i) => (
        <button
          aria-label={["矮樓", "高樓", "台北 101"][i]}
          key={i}
          disabled={i < n}
          onClick={() => {
            if (!nextTarget([0, 1, 2], levels, i))
              return hint("看看屋頂，先點剩下的樓裡最矮的那棟。");
            set([...levels, i]);
            if (n === 2) win();
            else hint(n ? "最後一棟最高！" : "對了，再找高一點的樓。");
          }}
        >
          <img src={art("scenes/towers" + i)} alt="" />
          {i < n && <b>{i + 1}</b>}
          {i === 2 && done && (
            <span>
              <ArrowUp />
            </span>
          )}
        </button>
      ))}
    </div>
  );
}
const animals = ["海龜", "小丑魚", "螃蟹"];
const positions = [
  [27, 34, 45, 46],
  [83, 23, 25, 29],
  [56, 75, 31, 35],
];
function Ocean({ win, hint }: Props) {
  const [seen, set] = useState<number[]>([]);
  return (
    <>
      <div className="dive">
        <img src={art("scenes/underwater")} alt="海底的珊瑚和三種動物" />
        {positions.map(([x, y, w, h], i) => (
          <button
            key={i}
            aria-label={"拍下" + animals[i]}
            style={{
              left: x - w / 2 + "%",
              top: y - h / 2 + "%",
              width: w + "%",
              height: h + "%",
            }}
            disabled={seen.includes(i)}
            onClick={() => {
              if (seen.includes(i)) return;
              if (!nextTarget([0, 1, 2], seen, i))
                return hint(
                  "看看還沒拍的第一個影子，找找" + animals[seen.length] + "！",
                );
              set([...seen, i]);
              if (seen.length === 2) win();
              else
                hint(
                  "拍到" + animals[i] + "了！再找找" + animals[i + 1] + "。",
                );
            }}
          >
            {seen.includes(i) && <Check />}
          </button>
        ))}
      </div>
      <div className="photos">
        {animals.map((name, i) => (
          <div
            key={name}
            className={
              seen.includes(i) ? "taken" : seen.length === i ? "target" : ""
            }
          >
            {seen.includes(i) ? (
              <div
                className="snap"
                style={{
                  backgroundImage: "url(" + art("scenes/underwater") + ")",
                  backgroundPosition: ["11% 23%", "99% 9%", "59% 92%"][i],
                }}
              />
            ) : (
              <svg viewBox="0 0 100 60" aria-hidden="true">
                <path
                  d={
                    [
                      "M12 32Q18 16 39 14Q23 1 47 4Q61 5 66 15C82 0 100 16 90 27Q85 33 72 32Q84 57 68 54Q56 51 50 40Q21 64 28 44Q4 56 12 39L3 36Z",
                      "M9 32Q32 6 54 15Q76 18 78 25L96 12Q90 30 96 47L76 37Q55 58 32 45Q10 40 9 32",
                      "M24 30Q1 32 4 8L16 18L23 6Q33 17 28 26Q50 12 72 26Q67 17 77 6L84 18L96 8Q99 32 76 30L94 43L75 37L87 54L66 42L70 56L58 46H42L30 56L34 42L13 54L25 37L6 43Z",
                    ][i]
                  }
                />
              </svg>
            )}
            {seen.length === i && <Camera />}
            {name}
          </div>
        ))}
      </div>
    </>
  );
}
const games = { "chiayi-county": Railway, taipei: Towers, pingtung: Ocean };
const start = {
  "chiayi-county": "選一段軌道，再點缺口，接好兩段就能發車。",
  taipei: "從矮到高，依序點三棟樓，讓電梯升上去！",
  pingtung: "照著影子的順序，先點海龜拍張照吧！",
};
function classic(id: TripId): id is keyof typeof games {
  return Object.hasOwn(games, id);
}
export function Mission({
  id,
  complete,
  notify,
}: {
  id: TripId;
  complete: () => void;
  notify: (s: string) => void;
}) {
  const first = classic(id) ? start[id] : tasks[id].hint;
  const [round, restart] = useState(0),
    [message, hint] = useState<string>(first),
    [done, set] = useState(false);
  const props = {
    key: round,
    done,
    hint,
    win: () => {
      if (!done) {
        set(true);
        complete();
      }
    },
  };
  return (
    <div className="mission">
      <div className="guideLine">
        <img src={art("think")} alt="熊寶" />
        <span aria-live="polite">{done ? "任務完成！" : message}</span>
        <Listen text={done ? "任務完成！" : message} onError={notify} />
      </div>
      {classic(id)
        ? createElement(games[id], props)
        : createElement(Adventure, { ...props, id })}
      {!done && (
        <button
          onClick={() => {
            restart(round + 1);
            hint(first);
          }}
        >
          <RotateCcw />
          重來
        </button>
      )}
    </div>
  );
}
