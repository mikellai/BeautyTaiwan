import { useEffect, useState, useRef, type PointerEvent } from "react";
import { Check, Image, Lightbulb, RotateCcw, ArrowRight } from "lucide-react";
import { art, pop } from "../../services/media";
import { trips, type TripId } from "../../content/trips";
import { Listen } from "../../components/UI";
import { useGame } from "../../domain/state";
import {
  adjacent,
  fresh,
  matches,
  puzzle,
  refill,
  suggestion,
  swap,
  width,
} from "../../domain/arcade";
import { Aim } from "./Aim";
import "./arcade.css";

export type Round = {
  id: TripId;
  level: number;
  calm: boolean;
  help: boolean;
  say: (s: string) => void;
  score: (value: number) => void;
  sound: () => void;
  goal: number;
};
const rules = {
  puzzle: ["點兩片交換，也能拖曳。拼回完整風景！", 9, 12, "片"],
  match: ["交換相鄰圖案，橫排或直排連成三個就能消除！", 30, 48, "個"],
  pop: ["只點冒出來的主角！看清楚再出手。", 10, 16, "次"],
  ring: ["先選左、中、右，再趁力道進入綠色區投圈！", 4, 6, "圈"],
  dart: ["瞄準靶心，先定左右，再定上下。越靠中心分數越高！", 12, 18, "分"],
} as const;
const games = {
  puzzle: Tiles,
  match: Tiles,
  pop: Burrows,
  ring: Aim,
  dart: Aim,
};
export function Mission({
  id,
  complete,
  notify,
}: {
  id: TripId;
  complete: () => void;
  notify: (s: string) => void;
}) {
  const [{ still, sound, effects }] = useGame();
  const quiet = still || matchMedia("(prefers-reduced-motion: reduce)").matches;
  const [manual, setManual] = useState(quiet);
  const [level, setLevel] = useState(0),
    [attempt, restart] = useState(0);
  const [value, setValue] = useState(0),
    [message, say] = useState(""),
    [help, hint] = useState(false);
  const mode = trips[id].mode,
    Game = games[mode];
  const [instruction, first, second, unit] = rules[mode],
    goal = level ? second : first;
  const passed = value >= goal,
    timed = mode === "pop" || mode === "ring" || mode === "dart";
  const guide =
    manual && mode === "ring"
      ? "選方向，拖動力道到綠色區，再按投圈！"
      : manual && mode === "dart"
        ? "拖動滑桿，先定左右，再調上下射出！"
        : instruction;
  const line = passed
    ? level
      ? "任務完成！"
      : "第一關完成！再挑戰一關吧！"
    : message || guide;
  function reset(next: number) {
    setLevel(next);
    restart(attempt + 1);
    hint(false);
    say("");
    setValue(0);
  }
  function ding() {
    if (sound && effects) pop();
  }
  return (
    <div className={"mission arcade " + mode}>
      <div className="gameMeter">
        <b>第 {level + 1} 關</b>
        <progress max={goal} value={value} aria-label="本關進度" />
        <strong>
          {Math.min(value, goal)} / {goal} {unit}
        </strong>
      </div>
      <div className="guideLine">
        <img src={art("think")} alt="熊寶" />
        <span aria-live="polite">{line}</span>
        <Listen text={line} onError={notify} />
      </div>
      <div className="playArea" inert={passed}>
        <Game
          key={attempt}
          {...{ id, level, goal, calm: manual, help, say, sound: ding }}
          score={(v) => {
            setValue(v);
            hint(false);
            if (v >= goal && level === 1) complete();
          }}
        />
      </div>
      {passed ? (
        !level && (
          <button className="primary" autoFocus onClick={() => reset(1)}>
            下一關
            <ArrowRight />
          </button>
        )
      ) : (
        <div className="gameTools">
          <button
            aria-pressed={help}
            onClick={() => {
              hint(!help);
              say(
                !help && (mode === "puzzle" || mode === "match")
                  ? "交換兩個金框裡的圖案！"
                  : "",
              );
            }}
          >
            <Lightbulb />
            提示
          </button>
          {timed && !quiet && (
            <button
              aria-pressed={manual}
              onClick={() => {
                setManual(!manual);
                say("");
              }}
            >
              {mode === "pop" ? "慢慢找" : "手動瞄準"}
            </button>
          )}
          <button onClick={() => reset(level)}>
            <RotateCcw />
            重來
          </button>
        </div>
      )}
    </div>
  );
}

const sea = ["turtle", "games/star", "whale", "games/shell", "games/sun"];
const treats = [
  "stamps/miaoli",
  "stamps/taichung",
  "games/milk",
  "stamps/yilan",
  "games/sun",
];
const names: Record<string, string> = {
  turtle: "海龜",
  "games/star": "海星",
  whale: "鯨魚",
  "games/shell": "貝殼",
  "games/sun": "太陽",
  "stamps/miaoli": "草莓",
  "stamps/taichung": "珍奶",
  "games/milk": "牛奶",
  "stamps/yilan": "青蔥",
  "stamps/chiayi-city": "雞肉飯",
  "stamps/hsinchu-city": "彩窗",
  "stamps/lienchiang": "海浪",
  "stamps/nantou": "小羊",
  "stamps/hualien": "鯨魚尾巴",
  "games/unripe": "青草莓",
};
function Tiles({ id, level, calm, help, score, say, sound, goal }: Round) {
  const imageMode = trips[id].mode === "puzzle",
    cols = imageMode ? 3 + level : width,
    colors = 4 + level;
  const tokens = [
    ...new Set([
      trips[id].stamp,
      ...(id === "pingtung" || id === "lienchiang" ? sea : treats),
    ]),
  ];
  const [board, setBoard] = useState(() =>
    imageMode ? puzzle(goal) : fresh(colors),
  );
  const [pick, select] = useState(-1),
    [preview, show] = useState(false);
  const [total, count] = useState(0),
    [clearing, clear] = useState(new Set<number>());
  const [chain, combo] = useState(0);
  const [fall, setFall] = useState<number[]>([]);
  const timer = useRef<number>(0);
  useEffect(() => () => window.clearTimeout(timer.current), []);
  const wrong = board.findIndex((v, i) => v !== i);
  const pair = help
    ? imageMode
      ? [wrong, board.indexOf(wrong)]
      : suggestion(board)
    : [];
  function resolve(next: number[], sum: number, depth: number) {
    const found = matches(next);
    if (!found.size || depth > 12) {
      const renew = found.size > 0 || !suggestion(next).length;
      setBoard(renew ? fresh(colors) : next);
      clear(new Set());
      count(sum);
      score(sum);
      say(
        renew
          ? "新棋盤來了！"
          : depth > 1
            ? depth + " 連消！再找一組吧！"
            : "消得漂亮！再找一組吧！",
      );
      return;
    }
    sound();
    setBoard(next);
    clear(found);
    combo(depth + 1);
    timer.current = window.setTimeout(
      () => {
        const filled = refill(next, found, colors);
        if (!calm)
          setFall(
            next.map(
              (_, i) =>
                [...found].filter(
                  (cell) => cell % width === i % width && cell >= i,
                ).length,
            ),
          );
        resolve(filled, sum + found.size, depth + 1);
      },
      calm ? 0 : 375,
    );
  }
  function move(a: number, b: number) {
    if (clearing.size || preview || total >= goal) return;
    select(-1);
    if (a === b || (imageMode && (board[a] === a || board[b] === b))) return;
    const next = swap(board, a, b);
    if (imageMode) {
      const fixed = next.filter((v, i) => i === v).length;
      setBoard(next);
      count(fixed);
      score(fixed);
      if (fixed > total) sound();
      say(
        fixed > total
          ? "拼對了！打勾的拼片已經固定囉！"
          : "試試看對齊天空和地面的線條。",
      );
    } else if (!adjacent(a, b)) {
      select(b);
      say("選旁邊那一格，上下左右都可以！");
    } else if (!matches(next).size) say("還沒連成三個，換一對試試！");
    else {
      setFall([]);
      resolve(next, total, 0);
    }
  }
  const drag = useRef(-1),
    skip = useRef(false);
  function drop(e: PointerEvent<HTMLButtonElement>) {
    const end = document
      .elementFromPoint(e.clientX, e.clientY)
      ?.closest("button[data-cell]")
      ?.getAttribute("data-cell");
    if (drag.current >= 0 && end != null && +end !== drag.current) {
      skip.current = true;
      move(drag.current, +end);
    }
    drag.current = -1;
  }
  const scene = art("scenes/" + id);
  return (
    <>
      <div
        className="tileBoard"
        style={{ gridTemplateColumns: "repeat(" + cols + ",1fr)" }}
      >
        {board.map((piece, i) => {
          const fixed = imageMode && piece === i;
          return (
            <button
              key={i}
              data-cell={i}
              aria-label={
                (imageMode ? "拼片 " + (piece + 1) : names[tokens[piece]]) +
                "，位置 " +
                (i + 1) +
                (fixed ? " 已拼好" : pair.includes(i) ? " 提示" : "")
              }
              aria-pressed={pick === i}
              disabled={fixed || preview || !!clearing.size}
              className={[
                fixed ? "fixed" : "",
                pair.includes(i) ? "clue" : "",
                clearing.has(i) ? "vanish" : "",
              ].join(" ")}
              style={
                imageMode
                  ? {
                      backgroundImage: "url(" + scene + ")",
                      backgroundSize: cols + "00% 300%",
                      backgroundPosition:
                        ((piece % cols) * 100) / (cols - 1) +
                        "% " +
                        Math.floor(piece / cols) * 50 +
                        "%",
                    }
                  : undefined
              }
              onPointerDown={(e) => {
                if (e.isPrimary && e.button === 0) {
                  drag.current = i;
                  skip.current = false;
                  e.currentTarget.setPointerCapture(e.pointerId);
                }
              }}
              onPointerCancel={() => (drag.current = -1)}
              onPointerUp={drop}
              onClick={(e) => {
                if (skip.current && e.detail) {
                  skip.current = false;
                  return;
                }
                if (pick === -1) select(i);
                else move(pick, i);
              }}
            >
              {fixed ? (
                <Check />
              ) : (
                !imageMode && (
                  <img
                    key={piece + "-" + fall[i]}
                    className={fall[i] ? "fall" : ""}
                    draggable={false}
                    src={art(tokens[piece])}
                    alt=""
                  />
                )
              )}
            </button>
          );
        })}
        {preview && (
          <img className="preview" src={scene} alt={trips[id].name + "全景"} />
        )}
        {clearing.size > 0 && chain > 1 && (
          <b className="combo">{chain} 連消！</b>
        )}
      </div>
      {imageMode && total < goal && (
        <button
          className="peek"
          aria-pressed={preview}
          onClick={() => {
            show(!preview);
            select(-1);
          }}
        >
          <Image />
          {preview ? "繼續拼" : "看原圖"}
        </button>
      )}
    </>
  );
}
function hole(last: number) {
  return (last + 1 + Math.floor(Math.random() * 8)) % 9;
}
function Burrows({ id, level, calm, help, score, say, sound, goal }: Round) {
  const [spot, setSpot] = useState(() => Math.floor(Math.random() * 9)),
    [hits, setHits] = useState(0);
  const target = trips[id].stamp,
    name = names[target];
  const decoys =
    id === "hualien"
      ? ["turtle", "games/star", "games/shell"]
      : [
          "games/unripe",
          "games/sun",
          id === "yilan" ? "stamps/miaoli" : "stamps/yilan",
        ];
  useEffect(() => {
    if (calm || help || hits >= goal) return;
    const t = setTimeout(() => setSpot(hole(spot)), level ? 1300 : 2100);
    return () => clearTimeout(t);
  }, [spot, calm, help, hits, level, goal]);
  return (
    <>
      <div className="wanted">
        <img src={art(target)} alt="" />找{name}
      </div>
      <div
        className="burrows"
        style={{
          backgroundImage:
            "linear-gradient(#ffffff22,#fff8de88),url(" +
            art("scenes/" + id) +
            ")",
        }}
      >
        {Array.from({ length: 9 }, (_, i) => {
          const correct = i === spot,
            offset = (i - spot + 9) % 9;
          const fake = [(hits % 2) + 1, 5, 7].indexOf(offset);
          const token = correct
            ? target
            : fake >= 0 && fake <= level + 1
              ? decoys[fake]
              : null;
          return (
            <button
              key={i}
              aria-label={(token ? names[token] : "空洞") + " " + (i + 1)}
              className={help && correct ? "clue" : ""}
              onClick={() => {
                if (!correct) return say("看一看上面的圖案，找" + name + "！");
                sound();
                setHits(hits + 1);
                score(hits + 1);
                setSpot(hole(spot));
                say("抓到了！再找" + name + "！");
              }}
            >
              <span>
                {token && <img key={token} src={art(token)} alt="" />}
              </span>
            </button>
          );
        })}
      </div>
    </>
  );
}
