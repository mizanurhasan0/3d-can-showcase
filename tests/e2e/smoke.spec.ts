import { expect, test, type Page } from "@playwright/test";

const isMobile = (page: Page) => (page.viewportSize()?.width ?? 0) < 1024;

// Any runtime error on the page fails the test
let errors: string[] = [];

test.beforeEach(async ({ page }) => {
  errors = [];
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("console", (msg) => {
    if (msg.type() === "error") errors.push(msg.text());
  });
  await page.goto("/");
});

test.afterEach(() => {
  expect(errors, "console / page errors").toEqual([]);
});

test("loads the hero with title, headline and share buttons", async ({ page }) => {
  await expect(page).toHaveTitle(/NITRO/);
  await expect(page.getByRole("heading", { level: 1, name: "Nitro" })).toBeVisible();
  await expect(page.getByRole("img", { name: /energy drink can/ })).toBeVisible();
  await expect(page.getByRole("button", { name: "Share on X" }).first()).toBeVisible();
});

test("hero buttons are not covered by the shop below", async ({ page }) => {
  // A wide window: here the top of the shop shelf overlaps the hero's bottom
  if (!isMobile(page)) await page.setViewportSize({ width: 1920, height: 900 });
  const hero = page.locator('[data-scene="hero"]');
  // `trial` checks that nothing else would receive the click, without clicking
  for (const target of [
    hero.getByRole("link", { name: "Buy Now" }),
    hero.getByRole("link", { name: "More info" }),
    hero.getByRole("button", { name: "Share on X" }),
  ]) {
    await target.click({ trial: true, timeout: 5000 });
  }
});

test("the can label still covers the can after a resize", async ({ page }) => {
  const { width, height } = page.viewportSize()!;
  // Resize and scroll only once the story has taken over the can
  await expect(page.locator("html")).toHaveClass(/story-ready/);
  await page.setViewportSize({ width: Math.round(width * 0.6), height });
  // About is one screen down. Use the viewport height: just after a resize a
  // mobile page can still report a stale `innerHeight`
  await page.evaluate((y) => window.scrollTo(0, y), height);
  // Label offset in % of its width; HeroScene → AboutScene → ShopScene set it
  const offset = () =>
    page.locator("[data-can-label]").evaluate((label: HTMLElement) => {
      const { e } = new DOMMatrix(getComputedStyle(label).transform);
      return (e / label.offsetWidth) * 100;
    });
  await expect.poll(offset).toBeCloseTo(-68.36, 0);
});

test("navbar link scrolls to the shop", async ({ page }) => {
  if (isMobile(page)) {
    await page.getByRole("button", { name: "Open menu" }).click();
    await page.locator("#mobile-menu").getByRole("link", { name: "Shop" }).click();
  } else {
    await page
      .getByRole("navigation", { name: "Main" })
      .getByRole("link", { name: "Shop" })
      .click();
  }
  // The shop is the third screen of the story
  const target = await page.evaluate(() => window.innerHeight * 2);
  await expect
    .poll(() => page.evaluate(() => window.scrollY), { timeout: 5000 })
    .toBeCloseTo(target, -1);
  await expect(page.getByRole("button", { name: "Add to cart" })).toBeInViewport();
});

test("carousel brings another flavour to the middle", async ({ page }) => {
  await page.locator("#shop").scrollIntoViewIfNeeded();
  await expect(page.getByRole("button", { name: "Nitro Green (selected)" })).toBeAttached();

  if (isMobile(page)) {
    await page.getByRole("button", { name: "Previous flavour" }).click();
  } else {
    await page.getByRole("button", { name: "Show Nitro Red" }).click();
  }
  await expect(page.getByText("Nitro Red selected")).toBeAttached();
  await expect(page.getByRole("button", { name: "Nitro Red (selected)" })).toHaveAttribute(
    "aria-current",
    "true",
  );
});

test("cart: add, change quantity, checkout", async ({ page }) => {
  await page.getByRole("button", { name: "Add to cart" }).click({ force: true });
  const cart = page.getByRole("dialog", { name: "Your cart" });
  await expect(cart).toBeVisible();
  await expect(cart.getByText("Nitro Green")).toBeVisible();

  await cart.getByRole("button", { name: "Add one Nitro Green" }).click();
  await expect(cart.getByText("Total (2 cans)")).toBeVisible();
  await expect(cart.getByText("24.00 $").first()).toBeVisible();

  await cart.getByRole("button", { name: "Checkout" }).click();
  await expect(cart.getByText("Thank you!")).toBeVisible();
  await cart.getByRole("button", { name: "Back to shop" }).click();
  await expect(cart).toBeHidden();
});

test("contact form shows errors for empty fields", async ({ page }) => {
  await page.locator("#contact").scrollIntoViewIfNeeded();
  await page.getByRole("button", { name: "Send message" }).click();
  await expect(page.getByText("Please enter your name.")).toBeVisible();
  await expect(page.getByRole("textbox", { name: "Name" })).toBeFocused();
});

test("edge cans are skipped by the keyboard only while they are off screen", async ({ page }) => {
  test.skip(isMobile(page), "resizes from desktop to mobile");
  const edgeCan = page.getByRole("button", { name: "Show Nitro ENG", includeHidden: true });
  await expect(edgeCan).toHaveAttribute("tabindex", "0");

  await page.setViewportSize({ width: 390, height: 844 });
  await expect(edgeCan).toHaveAttribute("tabindex", "-1");
  await expect(edgeCan).toHaveAttribute("aria-hidden", "true");

  await page.setViewportSize({ width: 1440, height: 900 });
  await expect(edgeCan).toHaveAttribute("tabindex", "0");
});
