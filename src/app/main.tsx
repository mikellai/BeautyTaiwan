import { createRoot } from "react-dom/client";
import {
  lazy,
  Suspense,
  Component,
  type ReactNode,
  type CSSProperties,
  useEffect,
  useState,
  useRef,
} from "react";
import {
  HashRouter,
  Routes,
  Route,
  useLocation,
  useNavigate,
} from "react-router-dom";
import {
  ArrowRight,
  Settings,
  Volume2,
  VolumeX,
  Search,
  Map,
  BookOpen,
  Plus,
  Minus,
  Scan,
  Compass,
  X,
  MapPin,
} from "lucide-react";
import { Game, useGame } from "../domain/state";
import { land, regions, type Area } from "../content/counties";
import { Island, Insets } from "../features/map/Island";
import { Dialog, Listen } from "../components/UI";
import { art, pop, speak, stop } from "../services/media";
import "../styles/home.css";
import { isTrip } from "../content/trips";
import { Journey, useJourney, total } from "../domain/journey";
import { useSave } from "../services/storage";
import { useMusic } from "../services/music";
const Passport = lazy(() => import("../features/passport/Passport"));
const Options = lazy(() => import("../features/settings/Settings"));
const County = lazy(() => import("../features/county/County"));
const intro = "今天想去哪裡？點一個地方吧！";
function Home() {
  const { book } = useJourney();
  const count = total(book);

  const [state, update] = useGame();
  const { sound, voice, effects, still, zoom, selected: a } = state;
  const { pathname, state: routeState } = useLocation(),
    go = useNavigate();
  const [message, notify] = useState("");
  const tip = (
    <p role="status" className="notice" hidden={!message}>
      {message}
    </p>
  );
  const last = useRef<HTMLElement | SVGElement | null>(null);
  const opener = useRef<HTMLButtonElement | null>(null);
  const panel = useRef<HTMLButtonElement>(null);
  const home = () => go("/", { replace: true });
  function reset() {
    stop();
    update({ selected: null, zoom: 1 });
    notify("");
    if (pathname !== "/") home();
    if (a) last.current?.focus({ preventScroll: true });
  }
  function select(area: Area) {
    opener.current = null;
    if (pathname === "/" && !panel.current?.contains(document.activeElement))
      last.current = document.activeElement as HTMLElement;
    if (pathname !== "/") home();
    stop();
    if (sound && effects) pop();
    update({ selected: area });
  }
  useEffect(() => {
    const esc = (e: KeyboardEvent) => {
      if (e.key === "Escape" && pathname === "/") reset();
    };
    window.addEventListener("keydown", esc);
    return () => window.removeEventListener("keydown", esc);
  });
  useEffect(() => {
    stop();
    notify("");
    if (pathname !== "/") return;
    const target = opener.current ?? (a ? panel.current : last.current);
    opener.current = null;
    target?.focus({ preventScroll: true });
  }, [pathname, a]);
  useEffect(() => {
    if (!message) return;
    const timer = setTimeout(() => notify(""), 3500);
    return () => clearTimeout(timer);
  }, [message]);
  const open =
    (path: string) =>
    ({ currentTarget }: { currentTarget: HTMLButtonElement }) => {
      const switching = pathname === "/find" || pathname === "/passport";
      if (!switching) {
        opener.current = currentTarget;
        if (a) update({ selected: null });
        last.current = currentTarget;
      }
      go(path, { replace: switching });
    };
  const find = open("/find"),
    passport = open("/passport");
  function toggle() {
    stop();
    if (!sound && effects) pop();
    update({ sound: !sound });
  }
  const settings = open("/settings");
  const label = sound ? "關閉聲音" : "開啟聲音";
  const visit = a ? book[a.id] : null;

  const navigation = (
    <nav aria-label="主要導覽">
      <button
        aria-current={pathname === "/" ? "page" : undefined}
        onClick={reset}
      >
        <Map />
        地圖
      </button>
      <button
        aria-current={pathname === "/find" ? "page" : undefined}
        onClick={pathname === "/find" ? undefined : find}
      >
        <Search />
        找縣市
      </button>
      <button
        aria-current={pathname === "/passport" ? "page" : undefined}
        onClick={pathname === "/passport" ? undefined : passport}
      >
        <BookOpen />
        護照
      </button>
    </nav>
  );
  return (
    <main
      style={
        {
          "--sea": "url(" + art("sea") + ")",
          "--small-sea": "url(" + art("map/sea") + ")",
        } as CSSProperties
      }

      className={still ? "still" : ""}
      onClick={(e) => {
        if (e.target === e.currentTarget) reset();
      }}
    >
      <Island select={select} reset={reset} />
      <img
        className="logo"
        fetchPriority="high"
        src={import.meta.env.BASE_URL + "media/wordmark.svg"}
        alt="台灣遊樂園"
      />
      <div className="tools">
        <button
          className="round"
          aria-label={label}
          title={label}
          onClick={toggle}
        >
          {sound ? <Volume2 /> : <VolumeX />}
        </button>
        <button
          className="round gear"
          aria-label="設定"
          title="設定"
          onClick={settings}
        >
          <Settings />
          <span className="mobileText">設定</span>
        </button>
      </div>
      <button className="search primary" onClick={find}>
        <Search />
        找縣市
      </button>
      <Insets select={select} />
      <div className="scale">
        {(
          [
            [Plus, "放大", 2],
            [Minus, "縮小", 1],
            [Scan, "回到全島", 1],
          ] as const
        ).map(([Icon, title, z], i) => (
          <button
            key={i}
            aria-label={String(title)}
            title={String(title)}
            disabled={i !== 2 && zoom === z}
            onClick={i === 2 ? reset : () => update({ zoom: Number(z) })}
          >
            <Icon />
          </button>
        ))}
      </div>
      <button
        className="bear"
        aria-label={"熊寶提示，" + intro}
        onClick={() => {
          notify(intro);
          if (sound && voice)
            speak(intro, () =>
              notify("今天想去哪裡？點一個地方吧！（本機無國語語音）"),
            );
        }}
      >
        <span>
          今天想去哪裡？
          <br />
          點一個地方吧！
        </span>
        <picture>
          <source media="(max-width:700px)" srcSet={art("map/wave")} />
          <img src={art("map/bear")} alt="熊寶揮手" />
        </picture>
      </button>
      <button className="passport" onClick={passport}>
        <span>
          <Compass />
          旅行護照<b>{count} / 22</b>
        </span>
      </button>
      {navigation}
      {a && (
        <section key={a.id} className="card" aria-label="選取縣市">
          <button className="round close" aria-label="關閉選取" onClick={reset}>
            <X />
          </button>
          <div className="row">
            <img src={art(a.art)} alt="" />
            <h2>{a.name}</h2>
            <Listen text={a.name + "。" + a.question} onError={notify} />
          </div>
          <p>
            {visit?.stamp
              ? "已蓋章，再玩一次嗎？"
              : visit
                ? "探索中・已發現 " + visit.seen.length + " 個景點"
                : a.question}
          </p>
          <button
            ref={panel}
            className="primary"
            onClick={() => {
              update({ selected: null });
              go("/county/" + a.id);
            }}
          >
            出發
            <ArrowRight />
          </button>
        </section>
      )}
      {pathname === "/" && tip}
      {pathname === "/passport" && (
        <Passport
          navigation={navigation}
          select={select}
          close={() =>
            isTrip(routeState?.from)
              ? go("/county/" + routeState.from, { replace: true })
              : home()
          }
        />
      )}
      {pathname === "/settings" && <Options close={home} />}
      {pathname !== "/" &&
        pathname !== "/settings" &&
        pathname !== "/passport" && (
          <Dialog
            footer={pathname === "/find" ? navigation : undefined}
            title={pathname === "/find" ? "找縣市" : "找不到這個地方"}
            close={home}
          >
            {pathname === "/find" ? (
              regions.map((r, i) => (
                <div key={r}>
                  <h3>{r}</h3>
                  <div className="list">
                    {land
                      .filter((l) => l.region === i)
                      .map((l) => (
                        <div key={l.id}>
                          <button onClick={() => select(l)}>
                            <MapPin />
                            {l.name}
                            {i === 4 && l.id === "lienchiang" ? "（馬祖）" : ""}
                          </button>
                          <Listen
                            label={"朗讀" + l.name}
                            text={l.name}
                            onError={notify}
                          />
                        </div>
                      ))}
                  </div>
                </div>
              ))
            ) : (
              <button onClick={reset}>回地圖</button>
            )}
            {tip}
          </Dialog>
        )}
    </main>
  );
}
class Boundary extends Component<{ children: ReactNode }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? (
      <div>
        暫時無法讀取。<button onClick={() => location.reload()}>重試</button>
        <button
          onClick={() => {
            location.hash = "/";
            location.reload();
          }}
        >
          回地圖
        </button>
      </div>
    ) : (
      this.props.children
    );
  }
}
function App() {
  const { game, journeyState } = useSave();
  useMusic(game[0].sound && game[0].music);
  return (
    <Game.Provider value={game}>
      <HashRouter>
        <Journey.Provider value={journeyState}>
          <Boundary>
            <Suspense fallback={<p role="status">熊寶正在打開繪本…</p>}>
              <Routes>
                <Route path="/county/:id/*" element={<County />} />
                <Route path="*" element={<Home />} />
              </Routes>
            </Suspense>
          </Boundary>
          {journeyState.failed && (
            <small className="storage">
              這次可以繼續玩，關掉後可能存不住喔
            </small>
          )}
        </Journey.Provider>
      </HashRouter>
    </Game.Provider>
  );
}
// Reflow controls when the browser's preferred text size changes.
const measure = document.getElementById("type-size")!;
const resize = new ResizeObserver(([entry]) =>
  document.documentElement.classList.toggle(
    "largeText",
    entry.contentRect.width >= 21,
  ),
);
resize.observe(measure);
createRoot(document.getElementById("root")!).render(<App />);
