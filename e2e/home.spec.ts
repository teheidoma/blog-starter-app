import { expect, test } from "@playwright/test";

// Smoke test to confirm Playwright can boot the app and reach the home page.
test("home page renders", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Blog.");
  await expect(page.locator('a[href^="/posts/"]').first()).toBeVisible();
});
