// ABOUTME: Smoke test for the home page.
// ABOUTME: Verifies the application loads and renders the main heading.

import { test, expect } from "@playwright/test";

test("home page loads and shows heading", async ({ page }) => {
  await page.goto("/");
  await expect(
    page.getByRole("heading", { name: "Bug Tracker" }),
  ).toBeVisible();
});
