import { expect, test } from "@playwright/test";

test("portal layout renders the current project dashboard shell", async ({ page }) => {
  await page.goto("/dashboard");

  await expect(page.getByText("Grihabandhu")).toBeVisible();
  await expect(page.getByText("Ranjan Ojha")).toBeVisible();
  await expect(page.getByText("Villa Ranchi // GRB-2026-0412")).toBeVisible();
  await expect(page.getByRole("heading", { name: "Construction milestones" })).toBeVisible();
  await expect(page.getByRole("link", { name: "Live Monitor" })).toBeVisible();
  await expect(page.getByRole("link", { name: "Material Hub" })).toBeVisible();
});

test("material hub syncs category into the URL", async ({ page }) => {
  await page.goto("/materials");
  await page.getByRole("button", { name: "steel" }).click();

  await expect(page).toHaveURL(/category=steel/);
  await expect(page.getByText("Filtered Catalog")).toBeVisible();
  await expect(page.getByText("TMT Fe 550 Steel")).toBeVisible();
  await expect(page.getByText("OPC 53 Grade Cement")).not.toBeVisible();
});
