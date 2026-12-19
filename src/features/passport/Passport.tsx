import { useState, useEffect, useRef } from "react";
import { useSearchParams, useNavigate, useLocation } from "react-router-dom";
import {
  Stamp,
  BookHeart,
  Medal,
  Check,
  Lock,
  ArrowLeft,
  ChevronRight,
  MapPin,
  Utensils,
  Star,
} from "lucide-react";
import { Dialog, Listen } from "../../components/UI";
import { Ruby } from "../../components/Ruby";
import { land, type Area } from "../../content/counties";
import {
  trips,
  isTrip,
  type Guide,
  type Food,
  type Spot,
  type TripId,
} from "../../content/trips";
import { useJourney } from "../../domain/journey";
import { achievements, stamped } from "../../domain/achievements";
import { useGame } from "../../domain/state";
import { art, pop, stop } from "../../services/media";
import "./passport.css";

const tabs = [
  ["stamps", "印章", Stamp],
  ["album", "收藏", BookHeart],
  ["badges", "徽章", Medal],
] as const;
const guides = import.meta.glob<{ default: Guide }>(
  "../../content/guides/*.ts",
);
type Memory = { id: TripId; key: string; item: Spot | Food };
function Illustration({ entry }: { entry: Memory }) {
  const { item, id } = entry;
  return "image" in item ? (
    <img src={art("scenes/" + item.image)} alt={item.name} />
  ) : (
    <div
      role="img"
      aria-label={item.name}
      className="landscape"
      style={{
        backgroundImage: "url(" + art("scenes/" + id) + ")",
        backgroundPosition: item.x + "% " + item.y + "%",
      }}
    />
  );
}
function Album({ explore }: { explore: () => void }) {
  const { book } = useJourney();
  const [food, setFood] = useState(false);
  const [entries, set] = useState<Memory[]>();
  const [failed, error] = useState(false);
  const [picked, view] = useState<Memory>();
  const [msg, notify] = useState("");
  const [game, update] = useGame();
  const origin = useRef<HTMLButtonElement | null>(null);
  const back = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    let live = true;
    const ids = Object.keys(book).filter(isTrip);
    Promise.all(
      ids.map(async (id) => {
        const g = (await guides["../../content/guides/" + id + ".ts"]())
          .default;
        const v = book[id]!;
        return [
          ...v.seen.map((key) => ({ key, id, item: g.places[key] })),
          ...v.saved.map((key) => ({ key, id, item: g.foods[key] })),
        ];
      }),
    )
      .then((groups) => {
        if (live) set(groups.flat());
      })
      .catch(() => {
        if (live) error(true);
      });
    return () => {
      live = false;
      stop();
    };
  }, [book]);
  useEffect(() => {
    notify("");
    stop();
    if (picked) back.current?.focus();
    else origin.current?.focus();
  }, [picked]);
  if (failed)
    return (
      <button onClick={() => location.reload()}>暫時無法讀取，點我重試</button>
    );
  if (!entries) return <p>正在打開收藏圖鑑…</p>;
  const filtered = entries.filter((e) => "image" in e.item === food);
  return (
    <>
      <div hidden={!!picked}>
        <div className="filter">
          {[false, true].map((f) => (
            <button
              key={String(f)}
              aria-pressed={food === f}
              onClick={() => setFood(f)}
            >
              {f ? <Utensils /> : <MapPin />}
              {f ? "美食" : "景點"}{" "}
              {entries.filter((e) => "image" in e.item === f).length}
            </button>
          ))}
        </div>
        {filtered.length ? (
          <div className="memories">
            {filtered.map((e) => (
              <button
                key={e.id + e.key}
                onClick={(event) => {
                  origin.current = event.currentTarget;
                  view(e);
                }}
              >
                <Illustration entry={e} />
                <small>{trips[e.id].name}</small>
                {e.item.name}
              </button>
            ))}
          </div>
        ) : (
          <div className="emptyAlbum">
            <img src={art(food ? "scenes/food1" : "bear")} alt="" />
            <h3>
              {food ? "野餐籃還有好多空位！" : "第一張旅行回憶會在哪裡呢？"}
            </h3>
            <p>
              {food
                ? "打開野餐籃，選一樣美食，按「收藏」。"
                : "在場景裡點開景點，圖鑑就會記下來。"}
            </p>
            <button className="primary" onClick={explore}>
              去探索
              <ChevronRight />
            </button>
          </div>
        )}
      </div>
      {picked && (
        <div className="memory">
          <button ref={back} onClick={() => view(undefined)}>
            <ArrowLeft />
            回圖鑑
          </button>
          <Illustration entry={picked} />
          <h3>{picked.item.name}</h3>
          <div className="reading">
            <Ruby text={picked.item.story} />
          </div>
          <div className="filter">
            <button
              aria-pressed={game.ruby}
              onClick={() => update({ ruby: !game.ruby })}
            >
              注音{game.ruby ? "開" : "關"}
            </button>
            <Listen
              text={
                picked.item.name.replace("101", "一零一") +
                "。" +
                picked.item.story
              }
              onError={notify}
            />
          </div>
          <p role="status">{msg}</p>
        </div>
      )}
    </>
  );
}
function Awards() {
  const { book } = useJourney();
  const [final, show] = useState(false);
  const awards = achievements(stamped(book));
  if (final)
    return (
      <div className="souvenir">
        <img src={art("stamp")} alt="熊寶蓋章" />
        <img src={art("awards/all")} alt="環島冠軍" />
        <h3>環島紀念證書</h3>
        <p>你走過臺灣 22 個縣市，集滿了 22 枚印章！</p>
        <button className="primary" onClick={() => show(false)}>
          回徽章頁
        </button>
      </div>
    );
  return (
    <div className="awards">
      {awards.map((a) => (
        <div key={a.id} className={"award " + (a.earned ? "won" : "")}>
          <img src={art("awards/" + a.id)} alt="" />
          <div>
            <h3>{a.name}</h3>
            {a.goal}
            <b>
              {a.earned ? (
                <>
                  <Check />
                  已獲得
                </>
              ) : (
                <>
                  <Lock />
                  {a.progress} / {a.target}
                </>
              )}
            </b>
            {a.id === "all" && a.earned && (
              <button onClick={() => show(true)}>環島紀念頁</button>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}
function Stamps({ select }: { select: (a: Area) => void }) {
  const { book } = useJourney();
  return (
    <div className="spread">
      {[land.slice(0, 11), land.slice(11)].map((page, i) => (
        <div className="paper" key={i}>
          <h3>{i ? "南部・東部・離島" : "北部・中部"}</h3>
          <div className="stamps">
            {page.map((a) => {
              const v = book[a.id],
                image = art(trips[a.id].stamp);
              const status = v?.stamp ? "已蓋章" : v ? "探索中" : "去探索";
              return (
                <button
                  key={a.id}
                  className={v?.stamp ? "stamped" : "available"}
                  onClick={() => select(a)}
                  aria-label={a.name + "，" + status}
                >
                  <span className="imprint">
                    {v?.stamp ? (
                      <img src={image} alt="已蓋章" />
                    ) : (
                      <span style={{ backgroundImage: "url(" + image + ")" }} />
                    )}
                  </span>
                  <span>{a.name}</span>
                  {v && <small>{status}</small>}
                </button>
              );
            })}
            <div
              className="pageArt"
              aria-hidden="true"
              style={{
                backgroundImage: "url(" + art(i ? "boat" : "gull") + ")",
              }}
            />
          </div>
        </div>
      ))}
    </div>
  );
}
export default function Passport({
  select,
  close,
}: {
  select: (a: Area) => void;
  close: () => void;
}) {
  const [params, setParams] = useSearchParams();
  const location = useLocation();
  const go = useNavigate();
  const tab = tabs.find(([k]) => k === params.get("tab"))?.[0] ?? "stamps";
  const { book } = useJourney();
  const count = stamped(book).length;
  const [{ effects, sound }] = useGame();
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    stop();
    ref.current?.scrollTo(0, 0);
  }, [tab]);
  function explore() {
    go(
      "/county/" +
        (Object.keys(trips).find((id) => isTrip(id) && !book[id]?.stamp) ??
          "chiayi-county"),
    );
  }
  return (
    <Dialog
      className="passportBook"
      title="旅行護照"
      close={close}
      extra={
        <span className="tally" aria-live="polite">
          <Star />
          {count} / 22
        </span>
      }
    >
      <div className="bookTabs">
        {tabs.map(([k, title, Icon]) => (
          <button
            key={k}
            aria-pressed={k === tab}
            onClick={() => {
              if (effects && sound) pop();
              setParams({ tab: k }, { replace: true, state: location.state });
            }}
          >
            <Icon />
            {title}
          </button>
        ))}
      </div>
      <div className="binding">
        <div className="leaves" ref={ref} key={tab}>
          {tab === "stamps" ? (
            <Stamps select={select} />
          ) : tab === "album" ? (
            <Album explore={explore} />
          ) : (
            <Awards />
          )}
        </div>
      </div>
      <div className="bookFoot">
        <img src={art("wave")} alt="熊寶" />
        {tab === "stamps"
          ? count === 22
            ? "集滿了！到徽章頁看看環島紀念證書。"
            : "找兩個景點，完成遊戲，就能蓋章！"
          : tab === "album"
            ? "點圖看故事，也能再聽一次。"
            : "收集印章，解鎖新徽章！"}
      </div>
    </Dialog>
  );
}
