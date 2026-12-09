import { expect, type Page } from "@playwright/test";

/** Open the editing ribbon through the same control used by phone users. */
export async function openPlannerTools(page: Page) {
  await expect(page.locator(".gv-app")).toHaveAttribute("data-device-layout", /^(mobile|desktop)$/);
  const tools = page.getByRole("button", { name: "Tools", exact: true });
  if (await tools.isVisible() && await tools.getAttribute("aria-expanded") === "false") {
    await tools.click();
    await expect(tools).toHaveAttribute("aria-expanded", "true");
  }
}

/** Full artwork and exact symbol geometry are intentionally a desktop-layout feature. */
export async function openDetailedPlanner(page: Page) {
  await expect(page.locator(".gv-app")).toHaveAttribute("data-device-layout", /^(mobile|desktop)$/);
  if (await page.locator(".gv-app").getAttribute("data-device-layout") === "mobile") {
    await page.getByRole("button", { name: /^More/ }).click();
    await page.getByRole("button", { name: /Desktop/ }).click();
    await expect(page.locator(".gv-app")).toHaveAttribute("data-device-layout", "desktop");
  }
}
