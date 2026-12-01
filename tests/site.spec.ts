import { test, expect, type Page } from "@playwright/test";

/** Jump straight to a section anchor (no smooth scrolling in tests). */
async function goToSection(page: Page, id: string) {
  await page.evaluate((anchor) => {
    document.documentElement.style.scrollBehavior = "auto";
    document.getElementById(anchor)?.scrollIntoView();
  }, id);
}

test.describe("Home page", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/");
  });

  test("loads with the correct title", async ({ page }) => {
    await expect(page).toHaveTitle("EngineeriT — Data & Software Engineering");
  });

  test("shows the logo, its caption lines and the hero statement", async ({ page }) => {
    await expect(page.getByRole("img", { name: "EngineeriT logo" })).toBeVisible();
    const figure = page.locator("#hero-logo");
    await expect(figure).toContainText("Data engineering");
    await expect(figure).toContainText("Estd. 2022");
    await expect(figure).toContainText("Sofia");
    await expect(page.getByRole("heading", { level: 1, name: /data, done properly/i })).toBeVisible();
    await expect(page.getByRole("link", { name: /start a project/i })).toBeVisible();
  });

  test("header logo stays hidden until the hero mark is scrolled away", async ({ page }) => {
    // Playwright's role tree ignores `inert`, so check the attribute, the fade and real tab order.
    const homeLink = page.getByRole("banner").getByRole("link", { name: "EngineeriT — home" });
    await expect(homeLink).toHaveAttribute("inert", "");
    await expect(homeLink).toHaveCSS("opacity", "0");
    await page.keyboard.press("Tab"); // skip link
    await page.keyboard.press("Tab");
    await expect(homeLink).not.toBeFocused();

    await goToSection(page, "services");
    await expect(homeLink).not.toHaveAttribute("inert");
    await expect(homeLink).toHaveCSS("opacity", "1");
  });

  test("has no console errors", async ({ page }) => {
    const errors: string[] = [];
    page.on("console", (msg) => {
      if (msg.type() === "error") errors.push(msg.text());
    });
    page.on("pageerror", (err) => errors.push(err.message));
    await page.reload();
    await page.waitForTimeout(1000);
    expect(errors).toHaveLength(0);
  });

  test("launch section keeps the coming-soon message and countdown", async ({ page }) => {
    await goToSection(page, "launch");
    await expect(page.getByText("Coming soon", { exact: true })).toBeVisible();
    await expect(page.getByRole("heading", { name: /something great is being built/i })).toBeVisible();
    const timer = page.getByRole("timer", { name: "Time until launch" });
    await expect(timer).toBeVisible();
    for (const unit of ["days", "hours", "minutes", "seconds"]) {
      await expect(timer.getByText(unit, { exact: true })).toBeVisible();
    }
  });

  test("notify form confirms the email inline", async ({ page }) => {
    await goToSection(page, "launch");
    const input = page.getByPlaceholder("your@email.com");
    await input.fill("qa@engineerit.com");
    await expect(input).toHaveValue("qa@engineerit.com");
    await page.getByRole("button", { name: "Notify me" }).click();
    await expect(page.getByRole("status")).toContainText("qa@engineerit.com");
  });

  test("services accordion opens and closes", async ({ page }) => {
    await goToSection(page, "services");
    const trigger = page.getByRole("button", { name: /data platforms/i });
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
    await trigger.click();
    await expect(trigger).toHaveAttribute("aria-expanded", "true");
    await expect(page.getByRole("region", { name: /data platforms/i })).toContainText("What you get");
    await trigger.click();
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
  });

  test("footer carries the copyright line", async ({ page }) => {
    await goToSection(page, "contact");
    const footer = page.locator("footer");
    await expect(footer).toContainText("EngineeriT");
    await expect(footer).toContainText("All rights reserved");
  });
});

test.describe("Menu", () => {
  test("opens, closes with Escape and returns focus", async ({ page }) => {
    await page.goto("/");
    const button = page.getByRole("button", { name: "menu" });
    await button.click();
    await expect(page.getByRole("button", { name: "close" })).toHaveAttribute("aria-expanded", "true");
    const menu = page.getByRole("dialog", { name: "Site menu" });
    await expect(menu.getByRole("link", { name: /manifesto/i })).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(page.getByRole("button", { name: "menu" })).toHaveAttribute("aria-expanded", "false");
    await expect(page.getByRole("button", { name: "menu" })).toBeFocused();
  });

  test("navigates to the clients page", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("button", { name: "menu" }).click();
    await page.getByRole("dialog", { name: "Site menu" }).getByRole("link", { name: /clients/i }).click();
    await expect(page).toHaveURL(/\/clients$/);
    await expect(page.getByRole("heading", { level: 1, name: "Our Clients" })).toBeVisible();
  });
});

test.describe("Clients page", () => {
  test("lists every client with an external link", async ({ page }) => {
    await page.goto("/clients");
    await expect(page).toHaveTitle("Clients — EngineeriT");
    await expect(page.getByRole("link", { name: "EngineeriT — home" })).toBeVisible();
    const stickers = page.locator("main ul a[target='_blank']");
    await expect(stickers).toHaveCount(15);
    for (const link of await stickers.all()) {
      await expect(link).toHaveAttribute("rel", /noopener/);
    }
    await expect(page.getByRole("img", { name: "Volkswagen" })).toBeVisible();
  });

  test("footer links lead back to home sections", async ({ page }) => {
    await page.goto("/clients");
    await page.locator("footer").getByRole("link", { name: "Services" }).click();
    await expect(page).toHaveURL(/\/#services$/);
    await expect(page.getByRole("heading", { name: /what we engineer/i })).toBeInViewport();
  });
});

test("unknown routes show the 404 page", async ({ page }) => {
  await page.goto("/this-page-does-not-exist");
  await expect(page.getByRole("heading", { level: 1, name: /this pipe leads nowhere/i })).toBeVisible();
  await page.getByRole("link", { name: "Take me home" }).click();
  await expect(page).toHaveURL(/\/$/);
});

test.describe("Reduced motion", () => {
  test.use({ reducedMotion: "reduce" });

  test("content is shown without waiting for animations", async ({ page }) => {
    await page.goto("/");
    await goToSection(page, "manifesto");
    const statement = page.locator("#manifesto + section .reveal").first();
    await expect(statement).toHaveCSS("opacity", "1");
  });
});
