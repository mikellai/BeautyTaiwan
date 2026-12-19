import { chromium } from "playwright";
import sharp from "sharp";
const b = await chromium.launch();
const p = await b.newPage({ reducedMotion: "reduce" });
p.on("pageerror", (e) => console.log(e));
p.on("console", (m) => {
  if (m.type() === "error") console.log(m.text());
});
await p.addInitScript(() =>
  localStorage.setItem(
    "taiwan-adventure:progress:v1",
    JSON.stringify({
      schemaVersion: 1,
      book: {
        "chiayi-county": {
          seen: ["forest", "street"],
          saved: ["tea", "lunch"],
          won: true,
          stamp: 1700000000000,
        },
        taipei: { seen: ["tower"], saved: ["bun"], won: false },
      },
    }),
  ),
);
await p.goto("http://127.0.0.1:5173/#/passport");
for (const [width, height] of [
  [1440, 900],
  [390, 844],
  [320, 568],
  [768, 1024],
  [1024, 768],
]) {
  await p.setViewportSize({ width, height });
  for (const path of [
    "passport",
    "passport?tab=album",
    "passport?tab=badges",
    "settings",
  ]) {
    await p.goto("http://127.0.0.1:5173/#/" + path);
    await p.locator("dialog").waitFor();
    await p.waitForTimeout(260);
    console.log(
      width,
      path,
      await p
        .locator("dialog")
        .evaluate((d) => [
          d.scrollWidth - d.clientWidth,
          ...Array.from(d.querySelectorAll(".leaves")).map((l) => [
            l.scrollWidth - l.clientWidth,
            l.scrollHeight - l.clientHeight,
          ]),
        ]),
    );
    const n = path.replace("passport?tab=", "") + width;
    const shot = await p.screenshot();
    if ([390, 1440].includes(width))
      await sharp(shot)
        .webp({ quality: 90 })
        .toFile("docs/screens/" + n + ".webp");
  }
}
await b.close();
