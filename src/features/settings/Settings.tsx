import { useState, useEffect } from "react";
import {
  AudioLines,
  Music,
  Languages,
  Volume2,
  Wind,
  Check,
  Users,
  ArrowLeft,
  Trash2,
  MessageCircle,
  ChevronRight,
} from "lucide-react";
import { Dialog, Listen } from "../../components/UI";
import { Ruby } from "../../components/Ruby";
import { useGame, type Preferences } from "../../domain/state";
import { useJourney } from "../../domain/journey";
import { art, pop, stop } from "../../services/media";
import "./settings.css";
const options = [
  ["ruby", "注音", Languages],
  ["sound", "全部聲音", Volume2],
  ["voice", "導覽語音", MessageCircle],
  ["effects", "音效", AudioLines],
  ["music", "背景音樂", Music],
  ["still", "減少動態", Wind],
] as const;
export default function Settings({ close }: { close: () => void }) {
  const [state, update] = useGame();
  const { reset, failed } = useJourney();
  const [step, set] = useState(0);
  const [msg, notify] = useState("");
  const previous = () => (step ? set(step - 1) : close());
  useEffect(() => {
    stop();
    notify("");
  }, [step]);
  useEffect(() => {
    if (!msg) return;
    const t = setTimeout(() => notify(""), 3400);
    return () => clearTimeout(t);
  }, [msg]);
  function toggle(key: keyof Preferences) {
    stop();
    const value = !state[key];
    const enable = value && ["voice", "effects", "music"].includes(key);
    update({ [key]: value, ...(enable ? { sound: true } : {}) });
    if (
      (key === "effects" && value) ||
      (key === "sound" && value && state.effects)
    )
      pop();
  }
  return (
    <Dialog
      key={step}
      title={["設定", "給大人看", "清除旅行進度？", "再確認一次"][step]}
      close={previous}
      className="settings"
    >
      {step === 0 ? (
        <>
          <div className="sample">
            <img src={art("wave")} alt="熊寶" />
            <div>
              <Ruby text="一起去旅行吧！" />
            </div>
            <Listen text="一起去旅行吧！" onError={notify} />
          </div>
          {options.map(([key, title, Icon]) => (
            <button
              className="option"
              key={key}
              role="switch"
              aria-checked={state[key]}
              aria-label={title}
              onClick={() => toggle(key)}
            >
              <Icon />
              {title}
              <span>{state[key] ? "開啟" : "關閉"}</span>
              <i>{state[key] && <Check />}</i>
            </button>
          ))}
          {!state.sound && <p>目前已靜音，打開全部聲音就能聽到原來的設定。</p>}
          <button className="adults" onClick={() => set(1)}>
            <Users />
            給大人看
            <ChevronRight />
          </button>
        </>
      ) : step === 1 ? (
        <div className="parents">
          <h3>進度儲存</h3>
          <p>
            景點、美食、印章和偏好只保存在此瀏覽器。換裝置、清除瀏覽資料或使用無痕模式，都可能讓進度消失。
          </p>
          {failed && (
            <p role="alert">
              這次可以繼續玩，關掉後可能存不住喔。請檢查瀏覽器是否允許網站儲存資料。
            </p>
          )}
          <h3>隱私與聲音</h3>
          <p>
            本站不要求姓名、定位、錄音或相機，不放廣告或第三方追蹤。導覽只使用裝置上的臺灣國語語音，沒有合適的聲音時仍可閱讀文字。音樂在互動後播放。
          </p>
          <h3>資料來源</h3>
          <p>
            地圖改作自
            <a
              href="https://data.gov.tw/dataset/7442"
              target="_blank"
              rel="noreferrer"
            >
              內政部國土測繪中心 1140318 縣市界線
            </a>
            ，適用政府資料開放授權條款第 1
            版。景點及物產參考各地觀光機關、博物館與農業部資料，插畫為遊戲示意。
          </p>
          <a
            href={import.meta.env.BASE_URL + "sources.html"}
            target="_blank"
            rel="noreferrer"
          >
            查看各項資料來源
          </a>
          <button className="erase" onClick={() => set(2)}>
            <Trash2 />
            清除這台裝置的進度
          </button>
          <button onClick={() => set(0)}>
            <ArrowLeft />
            回設定
          </button>
        </div>
      ) : (
        <div className="confirm">
          <img src={art("think")} alt="熊寶思考" />
          <p>
            {step === 2
              ? "所有景點、收藏、通關紀錄、印章及徽章都會清除，聲音和注音偏好會保留。"
              : "清除後無法復原。確定要從第一站重新開始嗎？"}
          </p>
          <button className="primary" onClick={() => set(1)}>
            保留進度
          </button>
          <button
            className="erase"
            onClick={() => {
              if (step === 2) set(3);
              else if (reset()) {
                set(0);
                window.setTimeout(() => notify("已清除旅行進度"), 0);
              } else notify("無法清除，請檢查瀏覽器的儲存權限。");
            }}
          >
            {step === 2 ? "繼續清除" : "確定刪除全部進度"}
          </button>
        </div>
      )}
      {msg && (
        <p role="status" className="notice">
          {msg}
        </p>
      )}
    </Dialog>
  );
}
