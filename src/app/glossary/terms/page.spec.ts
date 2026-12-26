import { expect, test } from "@playwright/test";

test("filters climbing terms by search query", async ({ page }) => {
  await page.goto("/glossary/terms");

  await expect(page.getByRole("heading", { name: "ホールド" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "壁の形状" })).toBeVisible();

  await page.getByLabel("用語を検索").fill("すらぶ");

  await expect(page.getByRole("status")).toHaveText("1件ヒット");
  await expect(page.getByText("スラブ", { exact: true })).toBeVisible();
  await expect(page.getByRole("heading", { name: "ホールド" })).toBeHidden();
});
