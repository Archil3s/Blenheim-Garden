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
