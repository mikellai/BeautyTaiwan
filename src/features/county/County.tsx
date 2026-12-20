import { SpotCards } from "./SpotCards";
import { SpotArt } from "../../components/SpotArt";
import { useEffect, useState, useRef, lazy, Suspense } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  Check,
  BookOpen,
  List,
  ShoppingBasket,
  Gamepad2,
  Heart,
  MapPin,
  Maximize2,
  Volume2,
  VolumeX,
} from "lucide-react";
import { isTrip, trips, type TripId, type Guide } from "../../content/trips";
import { land } from "../../content/counties";
import { useGame } from "../../domain/state";
import { useJourney, empty, total } from "../../domain/journey";
import { Dialog, Listen } from "../../components/UI";
import { art, pop, stop } from "../../services/media";
import { Ruby } from "../../components/Ruby";
import { achievements, stamped } from "../../domain/achievements";
import "./county.css";
const Mission = lazy(() =>
  import("./Games").then((m) => ({ default: m.Mission })),
);
const guides = import.meta.glob<{ default: Guide }>(
  "../../content/guides/*.ts",
);
export default function County() {
  const { id, "*": page = "" } = useParams();
  const go = useNavigate();
  const [data, set] = useState<{ id: TripId; guide: Guide }>();
  const [failed, error] = useState(false);
  useEffect(() => {
    if (!isTrip(id)) return;
    let active = true;
    guides["../../content/guides/" + id + ".ts"]()
      .then((g) => {
        if (active) set({ id, guide: g.default });
      })
      .catch(() => {
        if (active) error(true);
      });
    return () => {
      active = false;
      stop();
    };
  }, [id]);
  if (!isTrip(id) || failed)
    return (
      <div role="alert">
        {failed ? "暫時無法讀取" : "找不到這一站"}
        <button onClick={() => location.reload()}>重試</button>
        <button onClick={() => go("/")}>回地圖</button>
      </div>
    );
  return data?.id === id ? (
    <Scene key={id} id={id} guide={data.guide} page={page} />
  ) : (
    <p role="status">熊寶正在翻開繪本…</p>
  );
}
function Scene({
  id,
  guide,
  page,
}: {
  id: TripId;
  guide: Guide;
  page: string;
}) {
  const trip = trips[id],
    go = useNavigate(),
    base = "/county/" + id;
  const { book, record } = useJourney(),
    v = book[id] ?? empty;
  const [{ sound, effects, ruby, still }, update] = useGame();
  const [msg, notify] = useState(""),
    [result, show] = useState(""),
    [missing, setMissing] = useState(false);
  const badges = achievements(stamped(book));
  const before = achievements(stamped(book).filter((x) => x !== id));
  const newAward = badges.find((a, i) => a.earned && !before[i].earned);
  const [award, setAward] = useState(false);
  const timer = useRef<number | undefined>(undefined);
  const returnFocus = useRef<HTMLElement | null>(null);
  const [overview, setOverview] = useState(false);
  const port = useRef<HTMLDivElement>(null);
  const [kind, slug, extra] = page.split("/");
  const spot =
    kind === "place" && extra === undefined && Object.hasOwn(guide.places, slug)
      ? guide.places[slug]
      : undefined;
  const food =
    kind === "food" && extra === undefined && Object.hasOwn(guide.foods, slug)
      ? guide.foods[slug]
      : undefined;
  const item = spot || food;
  const n = v.seen.length;
  const task = v.stamp
    ? n === trip.places.length
      ? "全找到了！去野餐籃看看吧！"
      : "已蓋章！再找找其他景點吧！"
    : n < 2
      ? "再找 " +
        (2 - n) +
        " 個景點" +
        (v.won ? "就能蓋章！" : "，一起玩遊戲！")
      : "來玩「" + trip.game + "」蓋章吧！";
  const move = (path = "", trigger?: HTMLButtonElement) => {
    if (!page)
      returnFocus.current = trigger ?? (document.activeElement as HTMLElement);
    stop();
    go(base + (path ? "/" + path : ""), { replace: !!page });
  };
  const back = () => {
    update({ selected: land.find((a) => a.id === id)! });
    go("/");
  };
  useEffect(() => {
    const view = port.current!;
    view.scrollTo({
      left: (view.scrollWidth - view.clientWidth) / 2,
      behavior: "instant",
    });
  }, []);
  useEffect(() => {
    notify("");
    show("");
    setAward(false);
    stop();
    if (page && !returnFocus.current)
      returnFocus.current = document.activeElement as HTMLElement;
    if (!page && returnFocus.current) {
      returnFocus.current.focus({ preventScroll: true });
      returnFocus.current = null;
    }
    if (spot) {
      if (!v.stamp && v.won && n === 1 && !v.seen.includes(slug))
        setAward(true);
      record({ id, time: Date.now(), type: "seen", item: slug });
    }
    return () => {
      window.clearTimeout(timer.current);
      stop();
    };
  }, [page]);
  useEffect(() => {
    if (!msg) return;
    const t = setTimeout(() => notify(""), 3500);
    return () => clearTimeout(t);
  }, [msg]);
  function finish() {
    if (sound && effects) pop();
    record({ id, time: Date.now(), type: "won" });
    timer.current = window.setTimeout(
      () => show(v.stamp ? "又成功了！" : n >= 2 ? "收集成功！" : "任務完成！"),
      still || matchMedia("(prefers-reduced-motion: reduce)").matches
        ? 0
        : 1250,
    );
  }
  function openSpot(key: string, trigger: HTMLButtonElement) {
    if (sound && effects) pop();
    move("place/" + key, trigger);
  }
  function close() {
    if (award) {
      setAward(false);
      show("收集成功！");
    } else move();
  }
  const title =
    result ||
    item?.name ||
    (page === "list"
      ? "找景點"
      : page === "basket"
        ? "野餐籃"
        : page === "game"
          ? trip.game
          : "找不到這一頁");
  const note = msg && (
    <p role="status" className="notice">
      {msg}
    </p>
  );
  const pan = (dir: number) =>
    port.current?.scrollBy({
      left: dir * port.current.clientWidth * 0.75,
      behavior: still ? "instant" : "auto",
    });
  return (
    <div
      className={"world " + id + (still ? " still" : "")}
      style={
        { "--card-sea": "url(" + art("map/sea") + ")" } as React.CSSProperties
      }
    >
      <div
        className="scenery"
        ref={port}
        tabIndex={0}
        aria-label="景點示意，可以左右移動"
      >
        <div className="canvas">
          {!missing ? (
            <img
              className="panorama"
              src={art("scenes/" + id)}
              alt={trip.name + "景點示意"}
              onError={() => setMissing(true)}
            />
          ) : (
            <img
              className="panorama fallbackArt"
              src={art("map/sea")}
              alt="海面示意"
            />
          )}
          {trip.places.map((key) => {
            const p = guide.places[key],
              seen = v.seen.includes(key);
            return (
              <button
                key={key}
                style={{
                  left: p.x + "%",
                  top: "min(" + p.labelY + "%, 100% - var(--label-clearance))",
                }}
                data-above={p.labelY < p.y || undefined}
                className={"flag " + (seen ? "found" : "")}
                aria-label={p.name + (seen ? "，找到了" : "")}
                onClick={(e) => openSpot(key, e.currentTarget)}
              >
                <span
                  className="touchSpot"
                  style={{ height: Math.abs(p.y - p.labelY) + "cqh" }}
                />
                {seen ? <Check /> : <MapPin />}
                {p.short}
              </button>
            );
          })}
          {id === "chiayi-county" && (
            <div className="steam">
              <i />
              <i />
              <i />
            </div>
          )}
          {id === "pingtung" && (
            <img className="swimmer" src={art("turtle")} alt="" />
          )}
          {id === "taipei" && (
            <img className="birds" src={art("gull")} alt="" />
          )}
        </div>
      </div>
      <div className="sceneTop">
        <button onClick={back}>
          <ArrowLeft />
          回地圖
        </button>
        <h1>
          {missing ? (
            trip.name
          ) : (
            <button
              className="overviewButton"
              onClick={() => {
                stop();
                setOverview(true);
              }}
              aria-haspopup="dialog"
            >
              {trip.name}
              <small>
                <Maximize2 aria-hidden="true" />
                看全景
              </small>
            </button>
          )}
        </h1>
        <button
          className="counter"
          onClick={() => go("/passport", { state: { from: id } })}
        >
          <BookOpen />
          {v.stamp ? "已蓋章" : "景點 " + n + " / " + trip.places.length}
        </button>
        <button
          className="round"
          aria-label={sound ? "關閉聲音" : "開啟聲音"}
          onClick={() => {
            stop();
            update({ sound: !sound });
          }}
        >
          {sound ? <Volume2 /> : <VolumeX />}
        </button>
      </div>
      {!missing && (
        <SpotCards
          id={id}
          guide={guide}
          seen={v.seen}
          current={spot ? slug : undefined}
          open={openSpot}
        />
      )}
      {overview && !page && (
        <Dialog
          title={trip.name + "全景"}
          className="overview"
          close={() => setOverview(false)}
        >
          <img src={art("scenes/" + id)} alt={trip.name + "景點全景插畫"} />
        </Dialog>
      )}
      <button className="pan left" aria-label="往左看" onClick={() => pan(-1)}>
        <ChevronLeft />
      </button>
      <button className="pan right" aria-label="往右看" onClick={() => pan(1)}>
        <ChevronRight />
      </button>
      {missing && (
        <button className="retry" onClick={() => location.reload()}>
          <img src={art("point")} alt="熊寶" />
          插畫讀取失敗，點我重試
        </button>
      )}
      <div className="dock">
        <div className="quest">
          <img src={art("point")} alt="熊寶" />
          <div aria-live="polite">
            <b>
              發現 {Math.min(2, n)} / 2　{v.won ? "遊戲完成" : "遊戲未完成"}
            </b>
            <div>{task}</div>
          </div>
          <Listen text={task} onError={notify} />
        </div>
        <div className="actions">
          <button onClick={(e) => move("list", e.currentTarget)}>
            <List />
            看清單
          </button>
          <button onClick={(e) => move("basket", e.currentTarget)}>
            <ShoppingBasket />
            野餐籃
          </button>
          <button
            className="primary"
            onClick={(e) => move("game", e.currentTarget)}
          >
            <Gamepad2 />
            {trip.game}
          </button>
        </div>
      </div>
      {!page && note}
      {page && (
        <Dialog key={page} title={title} close={close}>
          {result ? (
            <div className="prize">
              <img className="happy" src={art("stamp")} alt="熊寶歡呼" />
              {v.stamp && (
                <div className="seal">
                  <img src={art(trip.stamp)} alt="" />
                  {trip.name}
                </div>
              )}
              <h3>
                {v.stamp ? "護照裡有 " + total(book) + " / 22 枚印章" : task}
              </h3>
              {result === "收集成功！" && newAward && (
                <button
                  className="badgeAlert"
                  onClick={() => go("/passport?tab=badges")}
                >
                  <img src={art("awards/" + newAward.id)} width="52" alt="" />
                  新徽章・{newAward.name}
                </button>
              )}
              <div className="choices">
                {v.stamp ? (
                  <>
                    <button
                      onClick={() => go("/passport", { state: { from: id } })}
                    >
                      看護照
                    </button>
                    <button
                      className="primary"
                      onClick={() => go("/county/" + trip.next)}
                    >
                      去下一站
                    </button>
                  </>
                ) : (
                  <button
                    className="primary"
                    onClick={(e) => move("list", e.currentTarget)}
                  >
                    找景點
                  </button>
                )}
              </div>
            </div>
          ) : page === "game" ? (
            <Suspense fallback="正在準備遊戲…">
              <Mission id={id} complete={finish} notify={notify} />
            </Suspense>
          ) : page === "list" ? (
            <div className="localList">
              {trip.places.map((key) => (
                <button
                  key={key}
                  onClick={(e) => openSpot(key, e.currentTarget)}
                >
                  <SpotArt id={id} spot={guide.places[key]} />
                  {guide.places[key].name}
                  {v.seen.includes(key) && <Check />}
                </button>
              ))}
            </div>
          ) : page === "basket" ? (
            <div className="localList basket">
              {trip.foods.map((key) => (
                <button key={key} onClick={() => move("food/" + key)}>
                  <img src={art("scenes/" + guide.foods[key].image)} alt="" />
                  {guide.foods[key].name}
                  {v.saved.includes(key) && <Heart />}
                </button>
              ))}
            </div>
          ) : item ? (
            <div className="story">
              {spot ? (
                <SpotArt id={id} spot={spot} />
              ) : (
                <img src={art("scenes/" + food!.image)} alt={item.name} />
              )}
              <div className="storyTools">
                <b>
                  {spot
                    ? "找到了！"
                    : v.saved.includes(slug)
                      ? "已收藏"
                      : "在地好味道"}
                </b>
                <button
                  aria-pressed={ruby}
                  onClick={() => update({ ruby: !ruby })}
                >
                  注音{ruby ? "開" : "關"}
                </button>
                <Listen
                  text={item.name.replace("101", "一零一") + "。" + item.story}
                  onError={notify}
                />
              </div>
              <p>
                <Ruby text={item.story} />
              </p>
              <div className="choices">
                {spot ? (
                  <button className="primary" onClick={close}>
                    {award
                      ? "去蓋章"
                      : n === trip.places.length
                        ? "回場景"
                        : "再找一個"}
                  </button>
                ) : (
                  <>
                    <button onClick={(e) => move("basket", e.currentTarget)}>
                      回野餐籃
                    </button>
                    <button
                      className="primary"
                      disabled={v.saved.includes(slug)}
                      onClick={() =>
                        record({
                          id,
                          type: "saved",
                          item: slug,
                          time: Date.now(),
                        })
                      }
                    >
                      <Heart />
                      {v.saved.includes(slug) ? "已收藏" : "收藏"}
                    </button>
                  </>
                )}
              </div>
            </div>
          ) : (
            <button onClick={() => move()}>回場景</button>
          )}
          {note}
        </Dialog>
      )}
    </div>
  );
}
