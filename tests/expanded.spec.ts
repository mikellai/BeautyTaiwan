import { test, expect } from "@playwright/test";
import { trips } from "../src/content/trips";

test("舊存檔保留印章與收藏，新景點接續原有進度", async ({ page: p }) => {
  await p.goto("/sources.html");
  await p.evaluate(() => {
    localStorage.setItem(
      "taiwan-adventure:progress:v2",
      JSON.stringify({
        schemaVersion: 2,
        book: {
          "new-taipei": {
            seen: ["jiufen", "shifen"],
            saved: ["taro"],
            won: true,
            stamp: 12345,
          },
          keelung: { seen: ["port"], saved: [], won: true },
        },
      }),
    );
  });
  await p.goto("/#/county/new-taipei/place/yehliu");
  await expect(p.locator(".story ruby").first()).toBeVisible();
  await p.getByRole("button", { name: "再找一個" }).click();
  await expect(p.locator(".counter")).toContainText("已蓋章");
  await p.goto("/#/county/keelung/place/heping");
  await p.getByRole("button", { name: "去蓋章" }).click();
  await expect(p.locator(".seal")).toHaveText("基隆市");
  await p.getByRole("button", { name: "看護照" }).click();
  await p.reload();
  await expect(p.locator(".stamped img")).toHaveCount(2);
  const saved = await p.evaluate(
    () =>
      JSON.parse(localStorage.getItem("taiwan-adventure:progress:v2")!).book,
  );
  expect(saved["new-taipei"]).toMatchObject({
    stamp: 12345,
    seen: ["jiufen", "shifen", "yehliu"],
    saved: ["taro"],
  });
  expect(saved.keelung.seen).toEqual(["port", "heping"]);
  await p.goto("/#/passport?tab=album");
  await expect(
    p.locator(".memories button").filter({ hasText: "野柳地質公園" }),
  ).toBeVisible();
});

test("全臺 110 張景點卡可直連、朗讀、顯示注音及收藏", async ({ page: p }) => {
  test.setTimeout(240000);
  await p.addInitScript(() => {
    const voice = { lang: "zh-TW", localService: true };
    Object.defineProperty(window, "speechSynthesis", {
      value: {
        getVoices: () => [voice],
        cancel: () => {},
        speak: (u: SpeechSynthesisUtterance) => {
          document.body.dataset.spoken = u.lang + "|" + u.text;
        },
      },
    });
    Object.defineProperty(window, "SpeechSynthesisUtterance", {
      value: class {
        constructor(public text: string) {}
      },
    });
  });
  await p.setViewportSize({ width: 390, height: 844 });
  await p.goto("/");
  let i = 0;
  for (const [id, t] of Object.entries(trips)) {
    const guide = (await import("../src/content/guides/" + id + ".ts")).default;
    expect(t.places.length).toBe(5);
    for (const slug of t.places) {
      const spot = guide.places[slug];
      await p.goto("/#/county/" + id + "/place/" + slug);
      await expect(p.locator("dialog h2")).toHaveText(spot.name);
      await expect(p.locator(".story p ruby")).toHaveCount(
        spot.story.match(/\p{Script=Han}/gu).length,
      );
      const photo = p.locator(".story .photo");
      await expect(photo).toBeVisible();
      const coversCard = await photo.evaluate((el) => {
        if (!el.firstElementChild) return !!el.style.backgroundImage;
        const card = el.getBoundingClientRect();
        const scene = el.firstElementChild.getBoundingClientRect();
        return (
          scene.left <= card.left + 1 &&
          scene.top <= card.top + 1 &&
          scene.right >= card.right - 1 &&
          scene.bottom >= card.bottom - 1
        );
      });
      expect(coversCard, spot.name).toBe(true);
      await p.locator(".storyTools .round").click();
      await expect(p.locator("body")).toHaveAttribute(
        "data-spoken",
        "zh-TW|" + spot.name.replace("101", "一零一") + "。" + spot.story,
      );
      i++;
    }
  }
  expect(i).toBe(110);
  await p.goto("/#/passport?tab=album");
  await p.reload();
  await expect(p.locator(".memories .landscape")).toHaveCount(110);
  await expect(p.locator(".stamped")).toHaveCount(0);
});

test("看全景保留完整插畫，關閉後可繼續探索", async ({ page: p }) => {
  for (const [width, height] of [
    [320, 568],
    [844, 390],
    [1440, 900],
  ]) {
    await p.setViewportSize({ width, height });
    await p.goto("/#/county/new-taipei");
    const trigger = p.getByRole("button", { name: /看全景/ });
    await trigger.click();
    const full = p.getByRole("dialog", { name: "新北市全景" });
    const art = full.locator("img");
    await art.evaluate((e: HTMLImageElement) => e.decode());
    await expect(art).toBeInViewport({ ratio: 0.99 });
    await expect(art).toHaveCSS("object-fit", "contain");
    await expect(full.locator(".flag")).toHaveCount(0);
    if (width === 1440) await p.keyboard.press("Escape");
    else await full.getByRole("button", { name: "關閉" }).click();
    await expect(full).toHaveCount(0);
    await expect(p.locator(".counter")).toContainText("0 / 5");
  }
  await p.getByRole("button", { name: "淡水紅毛城" }).click();
  await expect(p.locator(".story")).toBeVisible();
});

test("長故事開啟時可直接點再找一個，捲到底可讀到最後一句", async ({
  page: p,
}) => {
  for (const [width, height] of [
    [1366, 768],
    [390, 844],
    [320, 568],
    [844, 390],
  ]) {
    await p.setViewportSize({ width, height });
    await p.goto("/#/county/yunlin/place/tunnel");
    const action = p.getByRole("button", { name: "再找一個" });
    await expect(action).toBeInViewport({ ratio: 1 });
    await expect(p.locator(".story .photo")).toBeVisible();
    const size = await p.locator(".story .photo").boundingBox();
    expect(size!.width).toBeLessThanOrEqual(409);
    await p.locator("dialog").evaluate((d) => (d.scrollTop = d.scrollHeight));
    const text = await p.locator(".story p").boundingBox();
    const button = await action.boundingBox();
    expect(text!.y + text!.height).toBeLessThanOrEqual(button!.y);
    await action.click();
    await expect(p.locator("dialog")).toHaveCount(0);
  }
});
