import { chromium } from "playwright";
import { trips } from "../src/content/trips.ts";
import sharp from "sharp";
const browser = await chromium.launch();
try {
  for (const [width, height] of [
    [1440, 900],
    [390, 844],
    [768, 1024],
    [1024, 768],
    [320, 568],
  ]) {
    const p = await browser.newPage({
      viewport: { width, height },
      reducedMotion: "reduce",
    });
    p.on("pageerror", (err) => {
      console.error(err);
      process.exitCode = 1;
    });
    for (const id of Object.keys(trips)) {
      await p.goto("http://127.0.0.1:5173/#/county/" + id);
      await p
        .locator(".world." + id + " .panorama")
        .evaluate((img) => img.decode());
      await p.waitForTimeout(200);
      const issues = await p.evaluate(() => {
        const scene = document.querySelector(".scenery");
        const errors = [];
        const initial = scene.scrollLeft;
        const track = document.querySelector(".cardTrack");
        for (const el of document.querySelectorAll(".world button")) {
          if (!el.offsetWidth) continue;
          if (el.matches(".postcard"))
            track.scrollLeft = el.parentElement.offsetLeft - track.offsetLeft;
          if (el.matches(".flag"))
            scene.scrollLeft = el.offsetLeft - scene.clientWidth / 2;
          const { left, top, width, height } = el.getBoundingClientRect();
          if (
            !el.contains(
              document.elementFromPoint(left + width / 2, top + height / 2),
            )
          )
            errors.push(el.outerHTML.slice(0, 100));
        }
        track.scrollLeft = 0;
        scene.scrollLeft = initial;
        return errors;
      });
      if (issues.length) console.log(width, id, issues);
      await p.mouse.move(0, 0);
      const save = async (name) =>
        sharp(await p.screenshot())
          .webp({ quality: 88 })
          .toFile("docs/screens/" + id + "-" + width + name + ".webp");
      if ([1440, 390].includes(width)) await save("");
      await p.locator(".actions .primary").click();
      await p.locator(".mission").waitFor();
      await p.waitForTimeout(180);
      if (width === 390) await save("-game");
      await p.locator("dialog header button").click();
    }
    await p.close();
  }
} finally {
  await browser.close();
}
