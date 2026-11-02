/**
 * The landing page, unauthenticated.
 *
 * Runnable without a session, which makes it the one E2E check that needs
 * nothing but a booted app. `proxy.ts` must let an anonymous visitor through
 * rather than redirecting to sign-in.
 */

import { expect, test } from "@playwright/test";

test("the landing page renders and offers a way in", async ({ page }) => {
  await page.goto("/");

  await expect(page).toHaveURL(/\/$/);
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  await expect(
    page.getByRole("link", { name: /create a notebook/i }).first()
  ).toHaveAttribute("href", "/dashboard");
});

test("the landing page's citations open their passage", async ({ page }) => {
  await page.goto("/");

  const passage = page.locator("#cat-passage");
  await expect(passage).toContainText("within a short distance of the pump");

  await page.getByRole("button", { name: /citation 2/i }).click();
  await expect(passage).toContainText("brewery");
  await expect(
    page.getByRole("button", { name: /citation 2/i })
  ).toHaveAttribute("aria-pressed", "true");
});
