import type { Spot, TripId } from "../content/trips";
import { art } from "../services/media";

export function SpotArt({
  id,
  spot,
  className = "photo",
}: {
  id: TripId;
  spot: Spot;
  className?: "photo" | "landscape";
}) {
  const backgroundImage = "url(" + art("scenes/" + id) + ")";
  const label = className === "photo" ? spot.name + "場景插畫" : spot.name;
  if (id === "taipei" || id === "chiayi-county" || id === "pingtung") {
    return (
      <div
        className={className}
        role="img"
        aria-label={label}
        style={{
          backgroundImage,
          backgroundPosition: spot.x + "% " + spot.y + "%",
        }}
      />
    );
  }
  // Five landmarks per panorama. Center each crop without exposing an edge on narrow thumbnails.
  const x = Math.max(100 / 6, Math.min(500 / 6, spot.x));
  const y = Math.max(18, Math.min(82, spot.y));
  return (
    <div
      className={className}
      role="img"
      aria-label={label}
      style={{
        position: "relative",
        overflow: "hidden",
        containerType: "size",
      }}
    >
      <div
        style={{
          position: "absolute",
          width: "max(300cqw,460cqh)",
          aspectRatio: "1.6",
          top: "50%",
          left: "50%",
          transform: "translate(-" + x + "%, -" + y + "%)",
          backgroundImage,
          backgroundSize: "100% 100%",
        }}
      />
    </div>
  );
}
