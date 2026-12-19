import sharp from "sharp";
import { mkdir } from "node:fs/promises";
// These derivatives only serve the map. Keep full-resolution originals for games and zoom.
const dir = "public/media/";
const targets = {
  logo: 450,
  wave: 170,
  sea: 960,
  bear: 600,
  trees: 128,
  mountain: 220,
  farm: 144,
  gull: 144,
  boat: 162,
  tower: 216,
  mill: 190,
  train: 192,
  crane: 190,
  balloon: 210,
  turtle: 192,
  whale: 212,
};
await mkdir(dir + "map", { recursive: true });
for (const [name, size] of Object.entries(targets)) {
  await sharp(dir + name + ".webp")
    .resize({
      width: size,
      height: size,
      fit: "inside",
      withoutEnlargement: true,
    })
    .webp({ quality: name === "sea" ? 82 : 88, effort: 6 })
    .toFile(dir + "map/" + name + ".webp");
}
await sharp(dir + "wave.webp")
  .resize(64, 64, { fit: "contain", background: "#ffefb0" })
  .webp({ quality: 90 })
  .toFile(dir + "map/icon.webp");
