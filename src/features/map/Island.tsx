import { useState, useRef, useEffect } from "react";
import { useJourney } from "../../domain/journey";
import paths from "../../content/map.json";
import { land, type CountyId, type Area } from "../../content/counties";
import { art } from "../../services/media";
import { useGame } from "../../domain/state";

type Props = { select: (a: Area) => void; reset: () => void };
const labels: [CountyId, number, number, number, number][] = [
  ["taipei", 309, 55, 177, 7],
  ["keelung", 347, 43, 468, 42],
  ["hsinchu-city", 190, 114, 63, 110],
  ["chiayi-city", 89, 397, -43, 398],
];
const zoomNames: Partial<Record<CountyId, [number, number]>> = {
  "new-taipei": [362, 76],
  taoyuan: [245, 74],
  "hsinchu-county": [234, 133],
  miaoli: [182, 184],
  taichung: [175, 224],
  changhua: [83, 293],
  nantou: [191, 312],
  yunlin: [65, 351],
  "chiayi-county": [146, 409],
  tainan: [66, 471],
  kaohsiung: [119, 513],
  pingtung: [130, 624],
  yilan: [339, 153],
  hualien: [271, 317],
  taitung: [237, 535],
};
const landmarks: [CountyId, string, number, number, number, number][] = [
  ["taipei", "tower", 278, -65, 69, 124],
  ["taichung", "mill", 116, 156, 81, 87],
  ["chiayi-county", "train", 103, 350, 89, 76],
  ["kaohsiung", "crane", 21, 499, 83, 85],
  ["taitung", "balloon", 212, 447, 84, 104],
  ["pingtung", "turtle", 72, 652, 87, 70],
  ["hualien", "whale", 364, 290, 102, 82],
];
const terrain: [string, number, number, number][] = [
  ["trees", 240, 97, 49],
  ["trees", 189, 147, 45],
  ["mountain", 218, 165, 82],
  ["trees", 317, 132, 40],
  ["mountain", 193, 237, 102],
  ["trees", 271, 302, 45],
  ["mountain", 173, 324, 86],
  ["trees", 199, 398, 41],
  ["trees", 143, 453, 48],
  ["farm", 54, 261, 62],
  ["trees", 37, 316, 41],
  ["farm", 39, 423, 55],
  ["trees", 145, 572, 46],
  ["gull", 408, 196, 69],
  ["boat", -78, 235, 78],
  ["trees", 334, 64, 38],
];
const insets = {
  penghu: "31 19 44 44",
  kinmen: "8 48 22 22",
  lienchiang: "2 34 24 24",
};
// Use a thinner surf layer on offshore islets to avoid suggesting larger land areas.
const rings = paths.coast
  .split("M")
  .filter(Boolean)
  .sort((a, b) => b.length - a.length);
const mainland = "M" + rings[0];
const islets = "M" + rings.slice(1).join("M");
export function Insets({ select }: Pick<Props, "select">) {
  const [{ selected }] = useGame();
  return (
    <aside>
      <div>
        {land.slice(19).map((a) => (
          <button
            key={a.id}
            aria-label={a.id === "lienchiang" ? "連江縣（馬祖）" : a.name}
            title={a.name}
            aria-pressed={selected === a}
            onClick={() => select(a)}
          >
            <svg id={a.id} viewBox={insets[a.id as keyof typeof insets]}>
              <path d={a.d} stroke="#fff6ce" strokeWidth=".48" fill={a.color} />
            </svg>
            {a.id === "lienchiang" ? "馬祖" : a.name.slice(0, 2)}
          </button>
        ))}
      </div>
      離島放大示意
    </aside>
  );
}
export function Island({ select, reset }: Props) {
  const { book } = useJourney();
  const [{ selected, zoom }] = useGame();
  const [hover, set] = useState<Area | null>(null);
  const [point, move] = useState([0, 0]);
  const viewport = useRef<HTMLDivElement>(null);
  const start = useRef([0, 0]);
  const pan = useRef([0, 0]);
  useEffect(() => {
    const el = viewport.current!;
    el.scrollLeft = (el.scrollWidth - el.clientWidth) / 2;
    el.scrollTop = (el.scrollHeight - el.clientHeight) / 2;
  }, [zoom]);
  function bind(a: Area) {
    return {
      onClick: () => {
        set(null);
        select(a);
      },
      onMouseEnter: (e: React.MouseEvent) => {
        move([
          Math.max(60, Math.min(window.innerWidth - 60, e.clientX)),
          Math.max(75, e.clientY),
        ]);
        set(a);
      },
      onMouseLeave: () => set(null),
    };
  }
  const highlighted = hover ?? selected;
  return (
    <>
      <div
        className={"viewport " + (zoom > 1 ? "zoom" : "")}
        ref={viewport}
        onPointerDown={(e) => {
          start.current = [e.clientX, e.clientY];
          pan.current = [e.currentTarget.scrollLeft, e.currentTarget.scrollTop];
        }}
        onPointerMove={(e) => {
          if (e.pointerType !== "mouse" || zoom === 1 || e.buttons !== 1)
            return;
          const dx = e.clientX - start.current[0],
            dy = e.clientY - start.current[1];
          if (Math.hypot(dx, dy) > 9) {
            e.currentTarget.setPointerCapture(e.pointerId);
            e.currentTarget.scrollTo(pan.current[0] - dx, pan.current[1] - dy);
            set(null);
          }
        }}
        onClickCapture={(e) => {
          if (
            e.detail &&
            Math.hypot(
              e.clientX - start.current[0],
              e.clientY - start.current[1],
            ) > 9
          )
            e.stopPropagation();
        }}
      >
        <svg
          className="island"
          aria-label="臺灣縣市地圖"
          viewBox="-125 -85 670 900"
          style={{ height: zoom * 100 + "%", width: zoom * 100 + "%" }}
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              set(null);
              reset();
            }
          }}
        >
          <defs>
            <path id="coast" d={mainland} />
            <linearGradient id="sun" x2=".35" y2="1">
              <stop stopColor="white" stopOpacity=".36" />
              <stop offset=".52" stopColor="white" stopOpacity=".02" />
              <stop offset="1" stopColor="#237438" stopOpacity=".18" />
            </linearGradient>
            <filter id="grain">
              <feTurbulence
                baseFrequency=".63"
                numOctaves="3"
                stitchTiles="stitch"
              />
            </filter>
            <clipPath id="clip">
              <use href="#coast" />
            </clipPath>
          </defs>
          <g className="decor" strokeLinejoin="round" fill="#ffe6a5">
            <path d={islets} stroke="white" strokeWidth="9" opacity=".6" />
            <path d={islets} stroke="#ffe09b" strokeWidth="5" />
            <use
              href="#coast"
              y="23"
              x="5"
              stroke="#037da0"
              strokeWidth="12"
              opacity=".48"
              style={{ filter: "blur(8px)" }}
            />
            <use
              href="#coast"
              y="13"
              stroke="#dfffff"
              strokeWidth="40"
              opacity=".38"
            />
            <use
              href="#coast"
              y="13"
              stroke="white"
              fill="none"
              strokeWidth="27"
              opacity=".9"
            />
            <use href="#coast" y="14" stroke="#ce904f" strokeWidth="13" />
            <use href="#coast" y="10" stroke="#ffca74" strokeWidth="15" />
            <use href="#coast" y="4" stroke="#fff1bd" strokeWidth="14" />
            <use href="#coast" y="5" stroke="#56a455" strokeWidth="5" />
          </g>
          {land.slice(0, 19).map((a) => (
            <path
              key={a.id}
              id={a.id}
              role="button"
              tabIndex={0}
              aria-label={a.name}
              aria-pressed={a === selected}
              d={a.d}
              fillRule="evenodd"
              fill={selected === a ? "#ffac46" : a.color}
              className="county"
              {...bind(a)}
              onFocus={(e) => {
                if (e.target.matches(":focus-visible")) {
                  set(a);
                  move([window.innerWidth / 2, 105]);
                }
              }}
              onBlur={() => set(null)}
              onKeyDown={(e) => {
                if (["Enter", " "].includes(e.key)) {
                  e.preventDefault();
                  select(a);
                }
              }}
            />
          ))}
          <g className="decor" clipPath="url(#clip)" strokeLinejoin="round">
            {land.slice(0, 19).map((a) => (
              <path
                key={a.id}
                d={a.d}
                stroke="white"
                strokeOpacity=".17"
                strokeWidth="8"
                fill="none"
              />
            ))}
          </g>
          <g className="decor" clipPath="url(#clip)">
            <rect width="410" height="780" fill="url(#sun)" />
            <rect
              width="410"
              height="780"
              filter="url(#grain)"
              opacity=".12"
              style={{ mixBlendMode: "multiply" }}
            />
          </g>
          {highlighted && highlighted.region !== 4 && (
            <path
              className="decor"
              d={highlighted.d}
              fill="#ffd44755"
              stroke="#d86a1c"
              strokeWidth="4"
              strokeLinejoin="round"
              fillRule="evenodd"
            />
          )}
          {terrain.map(([src, x, y, w], i) => (
            <image
              className="decor model"
              key={i}
              href={art(zoom > 1 ? src : "map/" + src)}
              x={x}
              y={y}
              width={w}
              height={w}
            />
          ))}
          {landmarks.map(([id, src, x, y, width, height]) => (
            <image
              key={id}
              className={"model toy " + src}
              href={art(zoom > 1 ? src : "map/" + src)}
              {...{ x, y, width, height }}
              {...bind(land.find((a) => a.id === id)!)}
            />
          ))}
          {landmarks.map(
            ([id, , x, y, width, height]) =>
              book[id] && (
                <g
                  className="decor"
                  key={id}
                  transform={`translate(${x + width * 0.88} ${y + height * 0.68})`}
                >
                  <circle
                    r="14"
                    fill={book[id]?.stamp ? "#19745b" : "#174489"}
                    stroke="white"
                    strokeWidth="3"
                  />
                  {book[id]?.stamp ? (
                    <path
                      d="M-7 0l5 5 9-10"
                      fill="none"
                      stroke="white"
                      strokeWidth="4"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  ) : (
                    <text y="6" textAnchor="middle" fontSize="17" fill="white">
                      {book[id]?.seen.length}
                    </text>
                  )}
                </g>
              ),
          )}
          {zoom > 1 &&
            land.map((a) => {
              const pos = zoomNames[a.id];
              return (
                pos && (
                  <g
                    key={a.id}
                    transform={`translate(${pos.join(" ")})`}
                    className="place"
                    {...bind(a)}
                  >
                    <rect
                      x="-30"
                      y="-13"
                      width="60"
                      height="26"
                      rx="13"
                      fill="#fffcf2"
                    />
                    <text
                      textAnchor="middle"
                      y="5"
                      fontSize="15"
                      fill="#22485c"
                    >
                      {a.name}
                    </text>
                  </g>
                )
              );
            })}
          {labels.map(([id, x, y, u, v]) => {
            const a = land.find((a) => a.id === id)!;
            return (
              <g key={id} className="pin" {...bind(a)}>
                <path
                  d={`M${x} ${y} L${(u + x) / 2} ${v} H${u}`}
                  stroke="#23628a"
                  strokeWidth="3"
                  fill="none"
                />
                <circle
                  cx={x}
                  cy={y}
                  r="6"
                  stroke="white"
                  strokeWidth="3"
                  fill="#ff813a"
                />
                <g className="badge">
                  <rect
                    className="plate"
                    x={u - 50}
                    y={v - 22}
                    width="100"
                    height="44"
                    rx="22"
                    fill={highlighted === a ? "#ffd447" : "#fffcf2"}
                  />
                  <text
                    className="label"
                    x={u}
                    y={v + 8}
                    textAnchor="middle"
                    fontSize="23"
                    fontWeight="900"
                    fill="#23435b"
                  >
                    {a.name}
                  </text>
                </g>
              </g>
            );
          })}
        </svg>
      </div>
      {hover && (
        <strong className="tip" style={{ left: point[0], top: point[1] }}>
          {hover.name}
        </strong>
      )}
    </>
  );
}
