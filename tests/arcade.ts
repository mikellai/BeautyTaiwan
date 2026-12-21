import { expect, type Page } from "@playwright/test";
import { trips, type TripId } from "../src/content/trips";
export async function win(p: Page, id: TripId) {
  const mode = trips[id].mode;
  const game = p.locator(".mission");
  const press = (name: string) =>
    game.getByRole("button", { name, exact: true }).press("Space");
  await expect(game).toBeVisible();
  for (let level = 1; level <= 2; level++) {
    await expect(game.locator(".gameMeter b")).toHaveText(
      "第 " + level + " 關",
    );
    for (let i = 0; i < 25; i++) {
      if ((await game.locator(".gameTools").count()) === 0) break;
      await press("提示");
      if (mode === "match" || mode === "puzzle") {
        const pair = game.locator(".tileBoard .clue");
        await pair.first().press("Enter");
        await pair.last().press("Enter");
      } else if (mode === "pop") {
        await game.locator(".burrows .clue").press("Enter");
      } else {
        const text = await game.locator(".aimHint").innerText();
        const values = text.match(/\d+/g)!;
        const slider = game.getByRole("slider");
        if (mode === "ring") {
          await press(text[0]);
          await slider.fill(values[0]);
          await press("投圈");
        } else {
          await slider.fill(values[0]);
          await press("定左右");
          await slider.fill(values[1]);
          await press("射出");
        }
      }
      await p
        .locator(".gameTools button[aria-pressed=true],.vanish,.thrown,.struck")
        .first()
        .waitFor({ state: "detached" });
    }
    if (level === 1) {
      await expect(p.locator(".prize")).toHaveCount(0);
      await press("下一關");
    }
  }
  await expect(p.locator(".prize")).toBeVisible();
}
