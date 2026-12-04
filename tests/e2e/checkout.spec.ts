import { expect, test, type Page } from "@playwright/test";

let errors: string[] = [];

test.beforeEach(({ page }) => {
  errors = [];
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("console", (msg) => {
    if (msg.type() === "error") errors.push(msg.text());
  });
});

test.afterEach(() => {
  expect(errors, "console / page errors").toEqual([]);
});

/** Opens /checkout with one green and two red cans in the cart. */
async function openWithCart(page: Page) {
  await page.goto("/checkout");
  await page.evaluate(() =>
    localStorage.setItem(
      "nitro-cart",
      JSON.stringify([
        { id: "green", quantity: 1 },
        { id: "red", quantity: 2 },
      ]),
    ),
  );
  await page.reload();
}

const noSideScroll = async (page: Page) =>
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
    ),
  ).toBeLessThanOrEqual(0);

async function fill(page: Page) {
  await page.getByLabel("Full name").fill("Test Buyer");
  await page.getByLabel("Phone").fill("01700000000");
  await page.getByLabel("Email").fill("buyer@example.com");
  await page.getByLabel("Address").fill("12 Test Road");
  await page.getByLabel("City").fill("Dhaka");
}

test("empty cart offers the shop", async ({ page }) => {
  await page.goto("/checkout");
  await expect(page.getByText("Your cart is empty.")).toBeVisible();
  await page.getByRole("link", { name: "Shop the range" }).click();
  await expect(page).toHaveURL(/\/#shop$/);
});

test("shows errors, focuses the first and clears them on typing", async ({ page }) => {
  await openWithCart(page);
  await page.getByRole("button", { name: /Place order/ }).click();
  await expect(page.getByText("Please enter your full name.")).toBeVisible();
  await expect(page.getByText("Please enter your city.")).toBeVisible();
  await expect(page.getByLabel("Full name")).toBeFocused();
  await page.getByLabel("Full name").fill("Test");
  await expect(page.getByText("Please enter your full name.")).toBeHidden();
  await noSideScroll(page);
});

test("quantities update the total; removing all empties the page", async ({ page }) => {
  await openWithCart(page);
  const button = page.getByRole("button", { name: /Place order/ });
  await expect(button).toHaveText("Place order · 34.00 $");
  await page.getByRole("button", { name: "Add one Nitro Green" }).click();
  await expect(button).toHaveText("Place order · 46.00 $");
  await page.getByRole("button", { name: "Remove", exact: true }).first().click();
  await page.getByRole("button", { name: "Remove", exact: true }).click();
  await expect(page.getByText("Your cart is empty.")).toBeVisible();
});

test("places the order with Enter and empties the cart", async ({ page }) => {
  await openWithCart(page);
  await fill(page);
  await page.getByLabel("City").press("Enter");
  await expect(page.getByRole("heading", { name: "Thank you!" })).toBeFocused();
  await expect(page.getByText(/^NT-[A-Z0-9]{6}$/)).toBeVisible();
  await expect(page.getByText("34.00 $")).toBeVisible();
  await noSideScroll(page);
  await page.reload();
  await expect(page.getByText("Your cart is empty.")).toBeVisible();
});

test("fits every screen size", async ({ page }, info) => {
  test.skip(info.project.name !== "desktop", "sets its own sizes");
  await openWithCart(page);
  for (const [width, height] of [
    [320, 568],
    [390, 844],
    [844, 390],
    [768, 1024],
    [1024, 768],
    [1440, 900],
    [1920, 1080],
  ]) {
    await page.setViewportSize({ width, height });
    await noSideScroll(page);
    const input = page.getByLabel("Full name");
    await expect(input).toHaveCSS("font-size", "16px");
    await page.getByRole("button", { name: /Place order/ }).click({ trial: true });
  }
});
