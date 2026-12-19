import { useState, type ReactNode, type CSSProperties } from "react";
import {
  Sun,
  Heart,
  Star,
  Check,
  ChevronRight,
  Flower2,
  ArrowUp,
  ArrowDown,
  RotateCcw,
  RotateCw,
  Undo2,
  Scissors,
  TrainFront,
  Triangle,
  Diamond,
  Circle,
} from "lucide-react";
import { art } from "../../services/media";
import { type NewId, tasks, type Task, type Steps } from "../../content/tasks";
import {
  collect,
  fly,
  heights,
  parts,
  painted,
  rotate,
  type Painting,
} from "../../domain/play";
import "./adventures.css";
type Props = {
  id: NewId;
  win: () => void;
  done: boolean;
  hint: (s: string) => void;
};
const image = (src: string, alt = "") => (
  <img src={art(src)} alt={alt} draggable={false} />
);
const symbols = [Star, Heart, Sun],
  shapes = [Triangle, Circle, Diamond];
const names = ["星星", "愛心", "太陽"];
function Mark({ i }: { i: number }) {
  const Icon = symbols[i];
  return (
    <span className={"mark m" + i}>
      <Icon />
    </span>
  );
}
function Stage({
  id,
  children,
  css = "",
}: {
  id: NewId;
  children: ReactNode;
  css?: string;
}) {
  return (
    <div
      className={"toyStage " + css}
      style={{ "--view": "url(" + art("scenes/" + id) + ")" } as CSSProperties}
    >
      {children}
    </div>
  );
}
function Lantern({ id, win, done, hint }: Props) {
  const [motif, choose] = useState<number>();
  return (
    <>
      <Stage id={id} css={"lanternWall " + (done ? "hung" : "")}>
        <div className="rope" />
        {[0, 1, 2].map((i) => (
          <div className="lamp" key={i}>
            {image("stamps/new-taipei")}
            {motif !== undefined && <Mark i={motif} />}
          </div>
        ))}
      </Stage>
      <div className="pickRow">
        {names.map((s, i) => (
          <button
            key={s}
            aria-pressed={motif === i}
            onClick={() => {
              choose(i);
              hint("天燈上有" + s + "了，掛起來吧！");
            }}
          >
            <Mark i={i} />
            {s}
          </button>
        ))}
      </div>
      <button className="primary" disabled={motif === undefined} onClick={win}>
        掛上故事牆
      </button>
    </>
  );
}
const gaps = [
  "M26 78 Q20 2 108 47",
  "M264 28 Q334 8 330 77",
  "M64 119 Q106 164 112 155 L150 128",
];
const boxes = ["15 9 104 84", "254 2 87 88", "53 104 108 70"];
function Rocks({ index }: { index: number }) {
  return (
    <svg viewBox={boxes[index]} className="rocks">
      <path
        d={gaps[index]}
        fill="none"
        stroke="#283945"
        strokeWidth="13"
        strokeLinecap="round"
      />
      <path
        d={gaps[index]}
        fill="none"
        stroke="#89939a"
        strokeWidth="9"
        strokeLinecap="round"
        strokeDasharray="3 10"
      />
    </svg>
  );
}
type Pairing = Extract<Task, { piece: string }>;
function Match({ id, win, hint, task }: Props & { task: Pairing }) {
  const [pick, set] = useState<number>(),
    [placed, fill] = useState<number[]>([]);
  const glass = task.type === "glass",
    weir = task.type === "weir",
    crane = id === "kaohsiung";
  const labels = glass
    ? ["三角", "圓形", "菱形"]
    : weir
      ? ["左彎", "斜彎", "下彎"]
      : names;
  const order = weir ? [0, 2, 1] : [2, 0, 1];
  function piece(i: number, blank = false) {
    if (weir) return <Rocks index={i} />;
    const Shape = shapes[i];
    if (glass)
      return (
        <svg
          className={"pane color" + i + (blank ? " blank" : "")}
          viewBox="0 0 32 32"
        >
          <Shape
            fill="inherit"
            width={28}
            height={28}
            x="2"
            y="2"
            strokeWidth={1.4}
          />
        </svg>
      );
    return (
      <>
        {!blank && image(crane ? "games/cargo" : "boat")}
        <Mark i={i} />
      </>
    );
  }
  function add(i: number) {
    if (pick === undefined) return hint("先選下方的" + task.piece + "。");
    if (pick !== i)
      return hint(
        "試試看，把" +
          labels[pick] +
          task.piece +
          "放進" +
          labels[pick] +
          task.target +
          "。",
      );
    const next = collect(placed, i, [0, 1, 2]);
    fill(next);
    set(undefined);
    if (next.length === 3) win();
    else hint("接對了！還有" + (3 - next.length) + "個位置。");
  }
  return (
    <>
      <Stage
        id={id}
        css={"matching type-" + task.type + (crane ? " craneGame" : "")}
      >
        {crane && (
          <div className="lifter" key={placed.length}>
            {image("stamps/kaohsiung")}
          </div>
        )}
        {weir && (
          <svg
            preserveAspectRatio="none"
            className="hearts"
            viewBox="0 0 360 180"
          >
            <g
              fill="none"
              stroke="#314456"
              strokeWidth="11"
              strokeLinecap="round"
            >
              <path
                d="M26 78 Q29 93 64 119 M150 128 C266 46 172 -17 108 47 M264 28 Q253 31 240 46 C173 -16 77 48 240 155 Q321 110 330 77"
                strokeDasharray="4 7"
              />
              {gaps.map((d, i) => (
                <path
                  key={i}
                  d={d}
                  stroke={placed.includes(i) ? "#314456" : "white"}
                  strokeDasharray={placed.includes(i) ? "4 7" : "2 13"}
                />
              ))}
            </g>
          </svg>
        )}
        <div className="destinations">
          {order.map((i) => (
            <button
              className={"dropZone z" + i}
              key={i}
              aria-label={labels[i] + task.target}
              disabled={placed.includes(i)}
              onClick={() => add(i)}
            >
              {!weir && piece(i, !placed.includes(i))}
              {placed.includes(i) && <Check className="tick" />}
            </button>
          ))}
        </div>
      </Stage>
      <div className="pickRow">
        {[1, 2, 0].map((i) => (
          <button
            key={i}
            disabled={placed.includes(i)}
            aria-label={labels[i] + task.piece}
            aria-pressed={pick === i}
            onClick={() => {
              set(i);
              hint("找出" + labels[i] + task.target + "。");
            }}
          >
            {piece(i)}
          </button>
        ))}
      </div>
    </>
  );
}
function StepsGame({ id, win, hint, task }: Props & { task: Steps }) {
  const [step, set] = useState(0);
  const puppet = id === "yunlin";
  const result = puppet
    ? "stamps/yunlin"
    : id === "tainan"
      ? "stamps/tainan"
      : id === "yilan"
        ? "stamps/yilan"
        : "scenes/food-" + id;
  function choose(i: number) {
    if (step !== i)
      return hint("先試試「" + task.steps[step][0] + "」，跟著上面的順序做。");
    set(step + 1);
    if (i === 2) win();
    else hint("做得好！接著" + task.steps[i + 1][0] + "。");
  }
  return (
    <>
      <Stage id={id} css="workshop">
        <div className="recipe">
          {task.steps.map(([name], i) => (
            <span key={name} className={i === step ? "now" : ""}>
              {i < step && <Check />}
              {name}
              {i < 2 && <ChevronRight />}
            </span>
          ))}
        </div>
        <div
          key={step}
          className={"resultToy " + (puppet ? "pose" + step : "")}
        >
          {image(step === 3 || puppet ? result : task.steps[step][1])}
        </div>
        {step > 0 && <Check className="tick" />}
      </Stage>
      <div className="pickRow steps">
        {[2, 0, 1].map((i) => (
          <button key={i} disabled={i < step} onClick={() => choose(i)}>
            {image(task.steps[i][1])}
            {task.steps[i][0]}
          </button>
        ))}
      </div>
    </>
  );
}
function SearchGame({ id, win, hint }: Props) {
  const [found, set] = useState<number[]>([]);
  const bags = id === "taoyuan",
    berry = id === "miaoli",
    sheep = id === "nantou",
    whale = id === "hualien";
  const tags = [0, 2, 1, 0, 0, 1],
    ripe = [1, 3, 5];
  const targets = bags ? [0, 3, 4] : berry ? ripe : [0, 1, 2];
  const descriptions = ["噴氣", "水花", "尾鰭"];
  function choose(i: number) {
    const next = collect(found, i, targets);
    if (next === found)
      return hint(
        bags
          ? "再看看行李牌，要找星星圖案。"
          : "這顆還沒熟，找有白色小花記號的草莓。",
      );
    set(next);
    if (next.length === 3) win();
    else
      hint(
        (whale
          ? "記下了" + descriptions[i]
          : sheep
            ? "剪下一團羊毛"
            : "找到了") +
          "！還差" +
          (3 - next.length) +
          "個。",
      );
  }
  return (
    <Stage
      id={id}
      css={
        "seek " +
        (bags ? "airport" : berry ? "garden" : sheep ? "meadow" : "coast")
      }
    >
      <div className="tally4">
        {bags && <Mark i={0} />}
        {sheep && <Scissors />}
        {found.length} / 3
      </div>
      {sheep && <div className="sheepBody">{image("stamps/nantou")}</div>}
      <div className="objects">
        {Array.from({ length: berry || bags ? 6 : 3 }, (_, i) => {
          const label = bags
            ? names[tags[i]] + "行李" + (i + 1)
            : berry
              ? (ripe.includes(i) ? "成熟" : "青") + "草莓" + (i + 1)
              : sheep
                ? "羊毛" + (i + 1)
                : descriptions[i];
          const src = bags
            ? "games/case"
            : berry
              ? ripe.includes(i)
                ? "stamps/miaoli"
                : "games/unripe"
              : sheep
                ? "games/wool"
                : "games/" + ["blow", "splash", "tail"][i];
          return (
            <button
              key={i}
              aria-label={label}
              className={"obj o" + i}
              disabled={found.includes(i)}
              onClick={() => choose(i)}
            >
              {image(src)}
              {bags && <Mark i={tags[i]} />}
              {berry && ripe.includes(i) && <Flower2 />}
              {found.includes(i) && <Check className="tick" />}
            </button>
          );
        })}
      </div>
      {whale && (
        <div className="record">
          {descriptions.map((d, i) => (
            <span key={d}>
              {found.includes(i) && <Check />}
              {d}
            </span>
          ))}
        </div>
      )}
    </Stage>
  );
}
function Turntable({ id, win, done, hint }: Props) {
  const [index, set] = useState(0);
  function turn(dir: 1 | -1) {
    const next = rotate(index, dir);
    set(next);
    hint(next === 2 ? "對準星星了，按入庫吧！" : "再轉一次，看看星星在哪裡。");
  }
  return (
    <>
      <Stage id={id} css="depot">
        <div className="fan">
          {[0, 1, 2].map((i) => (
            <div
              className={"spur " + (i === index ? "aligned" : "")}
              key={i}
              style={{ transform: "rotate(" + (i - 1) * 52 + "deg)" }}
            >
              <b>{i === 2 ? <Star /> : i + 1}</b>
            </div>
          ))}
          <div
            className="turn"
            style={{ transform: "rotate(" + (index - 1) * 52 + "deg)" }}
          >
            <div className={done ? "parked" : ""}>{image("train")}</div>
          </div>
        </div>
      </Stage>
      <div className="controls4">
        <button aria-label="左轉" onClick={() => turn(-1)}>
          <RotateCcw />
          左轉
        </button>
        <button aria-label="右轉" onClick={() => turn(1)}>
          右轉
          <RotateCw />
        </button>
        <button className="primary" onClick={win} disabled={index !== 2}>
          <TrainFront />
          入庫
        </button>
      </div>
    </>
  );
}
function Balloon({ id, win, hint }: Props) {
  const [state, set] = useState({ level: 0, index: 0 });
  function move(dir: 1 | -1) {
    const next = fly(state.level, state.index, dir);
    set(next);
    if (next.index === 3) win();
    else
      hint(
        (state.index !== next.index ? "停對了！" : "") +
          "目標在第" +
          heights[next.index] +
          "層，再往" +
          (next.level < heights[next.index] ? "上" : "下") +
          "。",
      );
  }
  return (
    <>
      <Stage id={id} css="flight">
        {[4, 3, 2, 1, 0].map((level) => (
          <div
            className={heights[state.index] === level ? "goal" : ""}
            key={level}
          >
            <span>{level}</span>
            {heights[state.index] === level && (
              <b>
                <Star />
                停這裡
              </b>
            )}
          </div>
        ))}
        <div className="aerostat" style={{ bottom: state.level * 19 + "%" }}>
          {image("balloon")}
        </div>
      </Stage>
      <div className="controls4">
        <button disabled={state.level === 4} onClick={() => move(1)}>
          <ArrowUp />
          上升
        </button>
        <b>{state.index} / 3</b>
        <button disabled={!state.level} onClick={() => move(-1)}>
          <ArrowDown />
          下降
        </button>
      </div>
    </>
  );
}
const colors = ["#e8403d", "#ffaa18", "#18b885", "#3994e7", "#a765d8"];
const areas = [
  "M54 95 Q82 109 132 92 L151 87 L155 106 Q124 117 101 112 L60 101 Z",
  "M75 103 Q94 114 151 105 L157 119 Q133 153 103 143 Q85 135 75 103Z",
  "M107 103 Q109 95 117 100 Q127 95 129 106 Q136 119 122 119 L130 135 Q119 144 106 135 L111 118 Q99 116 107 103Z",
];
function Lion({ id, win, hint, done: propsDone }: Props) {
  const [color, pick] = useState(0),
    [history, save] = useState<Painting[]>([{}]);
  const current = history[history.length - 1];
  function paint(i: number) {
    if (propsDone) return;
    const next = { ...current, [parts[i]]: colors[color] };
    if (next[parts[i]] === current[parts[i]]) return;
    save([...history, next]);
    hint(
      painted(next)
        ? "都塗好了！按下完成，讓大家看看。"
        : "還有" + (3 - Object.keys(next).length) + "個地方可以塗。",
    );
  }
  return (
    <>
      <Stage id={id} css="painting">
        <svg viewBox="0 0 192 192" aria-label="風獅爺彩繪">
          <image href={art("stamps/kinmen")} width="192" height="192" />
          {areas.map((d, i) => (
            <path
              key={i}
              id={"paint-" + i}
              d={d}
              fill={current[parts[i]] ?? "#fffadc"}
              fillOpacity=".9"
              stroke="#6c4028"
              strokeWidth="1.2"
              onClick={() => paint(i)}
            />
          ))}
        </svg>
      </Stage>
      <div className="swatches">
        {colors.map((c, i) => (
          <button
            key={c}
            style={{ backgroundColor: c }}
            aria-label={["紅色", "橘色", "綠色", "藍色", "紫色"][i]}
            aria-pressed={i === color}
            onClick={() => pick(i)}
          >
            {color === i && <Check />}
          </button>
        ))}
      </div>
      <div className="controls4">
        {parts.map((part, i) => (
          <button key={part} onClick={() => paint(i)}>
            {current[part] && <Check />}
            {part}
          </button>
        ))}
      </div>
      <div className="controls4">
        <button
          disabled={history.length === 1}
          onClick={() => {
            save(history.slice(0, -1));
            hint("可以再選顏色。");
          }}
        >
          <Undo2 />
          復原
        </button>
        <button className="primary" disabled={!painted(current)} onClick={win}>
          完成
        </button>
      </div>
    </>
  );
}
function Glow({ id, hint, win }: Props) {
  const [lit, set] = useState(0);
  function tap(n: number) {
    if (n !== lit + 1) return hint("下一道波紋是第" + (lit + 1) + "號。");
    set(n);
    if (n === 3) win();
    else hint("海面亮起來了，接著點第" + (n + 1) + "號。");
  }
  return (
    <Stage id={id} css="night">
      {[2, 1, 3].map((n) => (
        <button
          key={n}
          className={"wave4 w" + n}
          disabled={n <= lit}
          onClick={() => tap(n)}
          aria-label={"波紋" + n}
        >
          {n <= lit ? image("stamps/lienchiang") : n}
        </button>
      ))}
    </Stage>
  );
}
export function Adventure(props: Props) {
  const task = tasks[props.id];
  const { done } = props;
  let content: ReactNode;
  switch (task.type) {
    case "dock":
    case "glass":
    case "weir":
      content = <Match {...props} task={task} />;
      break;
    case "steps":
      content = <StepsGame {...props} task={task} />;
      break;
    case "lantern":
      content = <Lantern {...props} />;
      break;
    case "train":
      content = <Turntable {...props} />;
      break;
    case "balloon":
      content = <Balloon {...props} />;
      break;
    case "lion":
      content = <Lion {...props} />;
      break;
    case "glow":
      content = <Glow {...props} />;
      break;
    case "bags":
    case "berry":
    case "sheep":
    case "whale":
      content = <SearchGame {...props} />;
  }
  return (
    <fieldset className="adventure" disabled={done}>
      {content}
    </fieldset>
  );
}
