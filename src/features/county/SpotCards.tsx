import { useEffect, useRef, useState } from "react";
import {
  BookOpen,
  Check,
  ChevronLeft,
  ChevronRight,
  MapPin,
} from "lucide-react";
import { trips, type Guide, type TripId } from "../../content/trips";
import { SpotArt } from "../../components/SpotArt";

export function SpotCards({
  id,
  guide,
  seen,
  current,
  open,
}: {
  id: TripId;
  guide: Guide;
  seen: string[];
  current?: string;
  open: (key: string, trigger: HTMLButtonElement) => void;
}) {
  const places: readonly string[] = trips[id].places;
  const track = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);

  // Follow a story opened from the list or a direct link without marking swipes as visits.
  useEffect(() => {
    if (!current) return;
    const el = track.current!;
    el.scrollTo({
      left: places.indexOf(current) * el.clientWidth,
      behavior: "instant",
    });
  }, [current, places]);

  function turn(step: number) {
    const el = track.current!;
    const next = (index + step + places.length) % places.length;
    el.scrollTo({
      left: next * el.clientWidth,
      behavior: Math.abs(next - index) > 1 ? "instant" : "auto",
    });
  }
  return (
    <div className="spotCards" role="region" aria-label="景點卡，左右滑動切換">
      <div
        ref={track}
        className="cardTrack"
        onScroll={({ currentTarget: el }) => {
          if (el.clientWidth)
            setIndex(
              Math.max(
                0,
                Math.min(
                  places.length - 1,
                  Math.round(el.scrollLeft / el.clientWidth),
                ),
              ),
            );
        }}
      >
        {places.map((key) => {
          const spot = guide.places[key],
            found = seen.includes(key);
          return (
            <div key={key} className="spotSlide">
              <button
                className="postcard"
                aria-label={spot.name + (found ? "，再看故事" : "，看故事")}
                onClick={(e) => open(key, e.currentTarget)}
              >
                <SpotArt id={id} spot={spot} className="cardArt" />
                <span className="spotTitle">
                  {found ? <Check /> : <MapPin />}
                  {spot.name}
                </span>
                <span className="storyLink">
                  <BookOpen />
                  {found ? "再看故事" : "看故事"}
                </span>
              </button>
            </div>
          );
        })}
      </div>
      <div className="cardPager">
        <button aria-label="上一個景點" onClick={() => turn(-1)}>
          <ChevronLeft />
        </button>
        <span aria-live="polite" aria-atomic="true">
          <span className="cardDots" aria-hidden="true">
            {places.map((key, i) => (
              <i key={key} className={i === index ? "current" : ""} />
            ))}
          </span>
          {index + 1} / {places.length}
        </span>
        <button aria-label="下一個景點" onClick={() => turn(1)}>
          <ChevronRight />
        </button>
      </div>
    </div>
  );
}
