import { useEffect, useState } from "react";
import { Crosshair } from "lucide-react";
import { trips } from "../../content/trips";
import { points, power } from "../../domain/arcade";
import { art } from "../../services/media";
import type { Round } from "./Games";
const prizes = [
  "train",
  "turtle",
  "games/star",
  "stamps/miaoli",
  "balloon",
  "whale",
  "stamps/nantou",
  "stamps/taichung",
  "games/sun",
];
const lanes = ["左", "中", "右"];
function destination(last: number) {
  return (last + 1 + Math.floor(Math.random() * 8)) % 9;
}
export function Aim({ id, level, goal, score, help, calm, say, sound }: Round) {
  const ring = trips[id].mode === "ring";
  const [total, count] = useState(0),
    [target, aim] = useState(() => Math.floor(Math.random() * 9));
  const [locked, lock] = useState<number>(),
    [pos, setPos] = useState(0),
    [shot, fire] = useState<number>();
  const col = target % 3,
    row = Math.floor(target / 3),
    force = power(row),
    tolerance = level ? 8 : 12;
  const cx = 50 + (col - 1) * 15,
    cy = 50 + (row - 1) * 15,
    radius = level ? 22 : 30;
  const vertical = locked !== undefined;
  const x = locked ?? pos,
    y = vertical ? pos : cy;
  const hit = ring
    ? Number(locked === col && Math.abs(pos - force) <= tolerance)
    : points(x - cx, y - cy, radius);
  const landed = shot !== undefined;
  useEffect(() => {
    if (calm || landed || total >= goal) return;
    let direction = 1,
      marker = 0;
    const interval = setInterval(() => {
      marker += direction * (level ? 4 : 2);
      if (marker >= 100 || marker <= 0) direction *= -1;
      setPos(marker);
    }, 45);
    return () => clearInterval(interval);
  }, [calm, landed, vertical, level, total, goal]);
  useEffect(() => {
    if (shot === undefined) return;
    const timer = setTimeout(
      () => {
        if (shot) aim(destination(target));
        lock(undefined);
        setPos(0);
        fire(undefined);
      },
      calm ? 0 : 680,
    );
    return () => clearTimeout(timer);
  }, [shot, calm, target]);
  const axis = ring ? "力道" : vertical ? "上下" : "左右";
  function launch() {
    if (landed || total >= goal) return;
    if (!vertical) {
      lock(pos);
      setPos(0);
      say("再對準上下，按下射出！");
      return;
    }
    fire(hit);
    if (hit) sound();
    say(
      hit
        ? ring
          ? "套到了！換個位置再試一次。"
          : "命中！加 " + hit + " 分！"
        : ring
          ? locked !== col
            ? "看看主角在左邊、中間還是右邊！"
            : pos < force
              ? "差一點！再用力一些。"
              : "飛太遠了！力道小一點。"
          : "差一點！瞄準中間的紅心。",
    );
    count(total + hit);
    score(total + hit);
  }
  return (
    <>
      <div
        className="rangeScene"
        style={{
          backgroundImage:
            "linear-gradient(#185b7022,#003d5955),url(" +
            art("scenes/" + id) +
            ")",
        }}
      >
        {ring ? (
          <>
            <div className="shelves">
              {prizes.map((item, i) => (
                <div key={i} className={i === target ? "prizeToy" : ""}>
                  <img
                    src={art(i === target ? trips[id].stamp : item)}
                    alt={
                      i === target
                        ? "目標在" + lanes[col] + ["後", "中", "前"][row]
                        : ""
                    }
                  />
                </div>
              ))}
            </div>
            {locked !== undefined && (
              <i
                className={"hoop " + (landed ? "thrown" : "")}
                style={{
                  left: ((locked + 0.5) * 100) / 3 + "%",
                  top: landed ? 100 - pos + "%" : "96%",
                }}
              />
            )}
          </>
        ) : (
          <>
            <div
              className="bull"
              style={{ width: radius * 2 + "%", left: cx + "%", top: cy + "%" }}
            />
            <img className="dartLogo" src={art(trips[id].stamp)} alt="" />
            <span
              className={"sight " + (landed ? "struck" : "")}
              style={{ left: x + "%", top: y + "%" }}
            >
              {landed ? (
                <svg viewBox="0 0 80 80" aria-hidden="true" className="toyDart">
                  <path
                    d="M8 72L50 30"
                    stroke="#793d25"
                    strokeWidth="13"
                    strokeLinecap="round"
                  />
                  <path
                    d="M8 70L50 28"
                    stroke="#ffd34e"
                    strokeWidth="9"
                    strokeLinecap="round"
                  />
                  <path
                    d="M39 38L47 14Q50 6 57 7L73 7L73 23Q74 30 66 33Z"
                    fill="#ff7052"
                    stroke="#9f3f33"
                    strokeWidth="3"
                  />
                  <path
                    d="M44 36L69 11"
                    stroke="#fff1ba"
                    strokeWidth="4"
                    strokeLinecap="round"
                  />
                  <ellipse
                    cx="9"
                    cy="70"
                    rx="12"
                    ry="6"
                    transform="rotate(45 9 70)"
                    fill="#f75d48"
                    stroke="#ac3921"
                    strokeWidth="3"
                  />
                </svg>
              ) : (
                <Crosshair />
              )}
            </span>
          </>
        )}
      </div>
      {ring && (
        <div className="lanes">
          {lanes.map((l, i) => (
            <button
              key={i}
              aria-pressed={locked === i}
              className={help && col === i ? "clue" : ""}
              disabled={landed}
              onClick={() => {
                lock(i);
                setPos(0);
                say("對準綠色區，按下投圈！");
              }}
            >
              {l}
            </button>
          ))}
        </div>
      )}
      <div className="aimBar">
        <label>
          {axis} {pos}
          <span className="track">
            {(ring || help) && (
              <i
                style={{
                  left:
                    (ring ? force - tolerance : (vertical ? cy : cx) - 6) + "%",
                  width: (ring ? 2 * tolerance : 12) + "%",
                }}
              />
            )}
            <input
              aria-label={axis}
              type="range"
              min={0}
              max={100}
              step={1}
              value={pos}
              disabled={landed || !calm}
              onChange={(e) => setPos(Number(e.target.value))}
            />
          </span>
        </label>
        <button
          className="primary"
          disabled={landed || (ring && !vertical)}
          onClick={launch}
        >
          {ring ? "投圈" : vertical ? "射出" : "定左右"}
        </button>
      </div>
      {help && (
        <span className="aimHint">
          {ring
            ? lanes[col] + "邊，力道 " + force
            : "左右 " + cx + "，上下 " + cy}
        </span>
      )}
    </>
  );
}
