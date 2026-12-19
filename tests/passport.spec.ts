import { test, expect, type Page } from "@playwright/test";
const v1 = "taiwan-adventure:progress:v1",
  key = "taiwan-adventure:progress:v2";
const button = (p: Page, name: string) =>
  p.getByRole("button", { name, exact: true });
const toggle = (p: Page, name: string) => p.getByRole("switch", { name });
async function start(p: Page) {
  await p.addInitScript(
    ({ v1, key }) => {
      if (!localStorage.getItem(key))
        localStorage.setItem(
          v1,
          JSON.stringify({
            schemaVersion: 1,
            book: {
              taipei: {
                seen: ["tower", "zoo"],
                saved: ["noodle"],
                won: true,
                stamp: 1234,
              },
            },
          }),
        );
      localStorage.setItem("unrelated", "keep");
    },
    { v1, key },
  );
  await p.goto("/#/passport");
}
test("舊進度、相片、收藏及徽章可回看", async ({ page: p }) => {
  await start(p);
  await expect(p.locator(".tally")).toContainText("1 / 22");
  await button(p, "收藏").click();
  await expect(p.locator(".memories button")).toHaveCount(2);
  await p.locator(".memories button").first().click();
  await expect(p.locator(".memory ruby").first()).toBeVisible();
  await button(p, "回圖鑑").click();
  await button(p, "美食 1").click();
  await p.locator(".memories button").click();
  await expect(p.locator(".memory h3")).toHaveText("牛肉麵");
  await button(p, "徽章").click();
  await expect(p.locator(".award.won")).toHaveCount(1);
  await p.reload();
  await expect(p.locator(".award.won")).toContainText("探險新星");
  expect(
    await p.evaluate(
      (k) => JSON.parse(localStorage.getItem(k)!).book.taipei.stamp,
      key,
    ),
  ).toBe(1234);
});
test("偏好持久化，取消與二次確認重設", async ({ page: p }) => {
  await start(p);
  await p.goto("/#/settings");
  await toggle(p, "注音").click();
  await toggle(p, "導覽語音").click();
  await toggle(p, "音效").click();
  await toggle(p, "背景音樂").click();
  await toggle(p, "減少動態").click();
  await p.reload();
  for (const name of ["注音", "導覽語音", "音效"])
    await expect(toggle(p, name)).toHaveAttribute("aria-checked", "false");
  for (const name of ["背景音樂", "減少動態"])
    await expect(toggle(p, name)).toHaveAttribute("aria-checked", "true");
  await button(p, "聽一聽").click();
  await expect(p.locator("dialog .notice")).toContainText("導覽語音已關閉");
  await button(p, "給大人看").click();
  await button(p, "清除這台裝置的進度").click();
  await button(p, "繼續清除").click();
  await button(p, "保留進度").click();
  expect(
    await p.evaluate(
      (k) => JSON.parse(localStorage.getItem(k)!).book.taipei.stamp,
      key,
    ),
  ).toBe(1234);
  await button(p, "清除這台裝置的進度").click();
  await button(p, "繼續清除").click();
  await button(p, "確定刪除全部進度").click();
  await expect(toggle(p, "注音")).toBeVisible();
  await p.reload();
  await expect(toggle(p, "注音")).toHaveAttribute("aria-checked", "false");
  expect(await p.evaluate(() => localStorage.getItem("unrelated"))).toBe(
    "keep",
  );
  await p.goto("/#/passport");
  await expect(p.locator(".tally")).toContainText("0 / 22");
});
test("語音選擇本機國語、文字無注音，關閉停止播放", async ({ page: p }) => {
  await p.addInitScript(() => {
    Object.defineProperty(window, "speechSynthesis", {
      value: {
        getVoices: () => [
          { lang: "zh-TW", localService: false },
          { lang: "zh-TW", localService: true },
        ],
        speak: (u: SpeechSynthesisUtterance) => {
          document.documentElement.dataset.text = u.text;
          document.documentElement.dataset.local = String(
            u.voice?.localService,
          );
        },
        cancel: () => {
          delete document.documentElement.dataset.text;
        },
      },
    });
    Object.defineProperty(window, "SpeechSynthesisUtterance", {
      value: class {
        constructor(public text: string) {}
      },
    });
  });
  await p.goto("/#/settings");
  await button(p, "聽一聽").click();
  await expect(p.locator("html")).toHaveAttribute(
    "data-text",
    "一起去旅行吧！",
  );
  await expect(p.locator("html")).toHaveAttribute("data-local", "true");
  await p.keyboard.press("Escape");
  await expect(p.locator("html")).not.toHaveAttribute("data-text");
});
test("儲存額滿時仍可繼續集章及查閱", async ({ page: p }) => {
  await p.addInitScript(() => {
    Storage.prototype.setItem = () => {
      throw new DOMException("quota", "QuotaExceededError");
    };
  });
  await p.goto("/#/county/pingtung/place/park");
  await expect(p.locator(".storage")).toBeVisible();
  await button(p, "再找一個").click();
  await p.locator(".counter").click();
  await button(p, "收藏").click();
  await expect(p.locator(".memories button")).toHaveCount(1);
});
test("手機護照、圖鑑及設定無橫向溢出", async ({ page: p }) => {
  for (const [width, height] of [
    [320, 568],
    [390, 844],
    [768, 1024],
    [1024, 768],
    [1440, 900],
  ]) {
    await p.setViewportSize({ width, height });
    for (const page of [
      "passport",
      "passport?tab=album",
      "passport?tab=badges",
      "settings",
    ]) {
      await p.goto("/#/" + page);
      await p.locator("dialog").waitFor();
      expect(
        await p
          .locator("dialog,.leaves")
          .evaluateAll((els) =>
            els.every((el) => el.scrollWidth <= el.clientWidth + 1),
          ),
      ).toBe(true);
    }
  }
});
test("分頁間同步，晚載入的語音可使用", async ({ page: p }) => {
  await p.addInitScript(() => {
    const synth = Object.assign(new EventTarget(), {
      getVoices: (): unknown[] => [],
      cancel: () => {},
      speak: () => {
        document.documentElement.dataset.voice = "yes";
      },
    });
    Object.defineProperty(window, "speechSynthesis", { value: synth });
    Object.defineProperty(window, "SpeechSynthesisUtterance", {
      value: class {},
    });
    document.addEventListener(
      "click",
      () =>
        setTimeout(() => {
          synth.getVoices = () => [{ lang: "zh-Hant-TW", localService: true }];
          synth.dispatchEvent(new Event("voiceschanged"));
        }, 100),
      { once: true },
    );
  });
  await p.goto("/#/settings");
  await button(p, "聽一聽").click();
  await expect(p.locator("html")).toHaveAttribute("data-voice", "yes");
  const other = await p.context().newPage();
  await other.goto("/#/settings");
  await toggle(other, "音效").click();
  await expect(toggle(p, "音效")).toHaveAttribute("aria-checked", "false");
  await other.close();
});
