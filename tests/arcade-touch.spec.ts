import { test, expect } from "@playwright/test";
test.use({
  hasTouch: true,
  reducedMotion: "no-preference",
  viewport: { width: 320, height: 568 },
});
test("小手機觸控五種遊戲，手動瞄準和慢慢找可隨時切換", async ({ page: p }) => {
  const game = p.locator(".arcade");
  for (const id of [
    "chiayi-county",
    "pingtung",
    "miaoli",
    "taipei",
    "keelung",
  ]) {
    await p.goto("/#/county/" + id + "/game");
    await expect(game).toBeVisible();
    await expect(game.locator("progress")).toHaveAttribute("value", "0");
    expect(
      await game
        .locator("button")
        .evaluateAll((buttons) =>
          buttons.every((b) => b.offsetWidth >= 48 && b.offsetHeight >= 48),
        ),
    ).toBe(true);
    if (id === "keelung" || id === "taipei") {
      const range = game.getByRole("slider");
      await expect(range).toBeDisabled();
      await game.getByText("手動瞄準").tap();
      await expect(range).toBeEnabled();
      await game.getByText("提示", { exact: true }).tap();
      const hint = await game.locator(".aimHint").innerText();
      const [a, b] = hint.match(/\d+/g)!;
      if (id === "keelung") {
        await game.locator(".lanes .clue").tap();
        await range.fill(a);
        await game.getByText("投圈", { exact: true }).tap();
      } else {
        await range.fill(a);
        await game.getByText("定左右", { exact: true }).tap();
        await range.fill(b);
        await game.getByText("射出", { exact: true }).tap();
      }
    } else {
      if (id === "miaoli") await game.getByText("慢慢找").tap();
      await game.getByText("提示", { exact: true }).tap();
      const targets = game.locator(".clue");
      await targets.first().tap();
      if (id !== "miaoli") await targets.last().tap();
    }
    await expect(game.locator("progress")).not.toHaveAttribute("value", "0", {
      timeout: 10000,
    });
    // A long cascade can clear the first level in one move.
    const next = game.getByText("下一關", { exact: true });
    if (await next.isVisible()) await next.tap();
    await game.getByText("重來", { exact: true }).tap();
    await expect(game.locator("progress")).toHaveAttribute("value", "0");
    await expect(p.locator(".prize")).toHaveCount(0);
  }
});
