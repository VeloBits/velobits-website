import { test, expect } from "@playwright/test";

test.describe("Homepage", () => {
  test("has correct page title", async ({ page }) => {
    await page.goto("/");
    await expect(page).toHaveTitle(/Velobits/);
  });

  test("renders the header with Velobits brand", async ({ page }) => {
    await page.goto("/");
    const header = page.getByRole("banner");
    await expect(header).toBeVisible();
    await expect(header).toContainText("Velobits");
  });

  test("renders the footer with Velobits name", async ({ page }) => {
    await page.goto("/");
    const footer = page.getByRole("contentinfo");
    await expect(footer).toBeVisible();
    await expect(footer).toContainText("Velobits");
  });

  test("hero heading contains Revon and Velobits", async ({ page }) => {
    await page.goto("/");
    const h1 = page.getByRole("heading", { level: 1 });
    await expect(h1).toContainText("Revon");
    await expect(h1).toContainText("Velobits");
  });

  test("hero waitlist CTA is visible and links to #waitlist", async ({ page }) => {
    await page.goto("/");
    const hero = page.locator("#hero");
    const cta = hero.getByRole("link", { name: /Join the Revon Waitlist/i });
    await expect(cta).toBeVisible();
    await expect(cta).toHaveAttribute("href", "#waitlist");
  });

  test("hero how-it-works CTA links to #revon", async ({ page }) => {
    await page.goto("/");
    const hero = page.locator("#hero");
    const cta = hero.getByRole("link", { name: /See How It Works/i });
    await expect(cta).toBeVisible();
    await expect(cta).toHaveAttribute("href", "#revon");
  });

  test("navbar has main navigation landmark", async ({ page }) => {
    await page.goto("/");
    const nav = page.getByRole("navigation", { name: /Main navigation/i });
    await expect(nav).toBeVisible();
  });

  test("has no console errors on load", async ({ page }) => {
    const errors: string[] = [];
    page.on("console", (msg) => {
      if (msg.type() === "error") errors.push(msg.text());
    });
    await page.goto("/");
    expect(errors).toHaveLength(0);
  });

  test("logo links to '/'", async ({ page }) => {
    await page.goto("/");
    const logo = page.getByRole("link", { name: /Velobits home/i });
    await expect(logo).toHaveAttribute("href", "/");
  });

  test("navbar Join Waitlist CTA has href '/#waitlist'", async ({ page }) => {
    await page.goto("/");
    const nav = page.getByRole("navigation", { name: /Main navigation/i });
    await expect(nav.getByRole("link", { name: /Join Waitlist/i })).toHaveAttribute(
      "href",
      "/#waitlist"
    );
  });

  test("homepage renders all expected section IDs", async ({ page }) => {
    await page.goto("/");
    for (const id of ["hero", "revon", "products", "community", "about", "updates", "waitlist"]) {
      await expect(page.locator(`#${id}`)).toBeAttached();
    }
  });

  test("the roadmap section is gone", async ({ page }) => {
    await page.goto("/");
    await expect(page.locator("#roadmap")).toHaveCount(0);
  });

  test("FixMyText is archived and not shown on the home page", async ({ page }) => {
    await page.goto("/");
    await expect(page.getByRole("link", { name: /FixMyText/i })).toHaveCount(0);
  });

  test("the companion showcase switches device from its tabs", async ({ page }) => {
    await page.goto("/");
    const stage = page.locator("#cmp-stage");
    await page.getByRole("tab", { name: /Wear OS watch/i }).click();
    await expect(stage).toHaveAttribute("data-device", "watch");
  });
});
