import reading from "../content/reading.json";
import { useGame } from "../domain/state";
function pronounce(text: string, i: number) {
  const c = text[i],
    pair = text.slice(i, i + 2),
    previous = text[i - 1];
  if (pair === "樂器" || (c === "樂" && previous === "音")) return "ㄩㄝˋ";
  if (pair === "為什") return "ㄨㄟˋ";
  if (pair === "地發") return "˙ㄉㄜ";
  if (pair === "得月") return "ㄉㄜˊ";
  if (pair === "長著") return "ㄓㄤˇ";
  if (c === "分" && previous === "水") return "ㄈㄣˋ";
  if (c === "子" && /[房豆扇毯村燕鼻樣日孩稻]/.test(previous)) return "˙ㄗ";
  if (/種[可著了]/.test(pair)) return "ㄓㄨㄥˋ";
  if (/一[塊大棟段面片道個座次樣路站陣畫]/.test(pair)) return "ㄧˊ";
  if (c === "一" && pair !== "一零" && previous !== "零" && previous !== "第")
    return "ㄧˋ";
  return (reading as Record<string, string>)[c];
}
export function Ruby({ text }: { text: string }) {
  const [{ ruby }] = useGame();
  if (!ruby) return text;
  return (
    <span aria-label={text}>
      {Array.from(text).map((c, i) => {
        const sound = pronounce(text, i);
        return sound ? (
          <ruby key={i}>
            {c}
            <rt>{sound}</rt>
          </ruby>
        ) : (
          c
        );
      })}
    </span>
  );
}
