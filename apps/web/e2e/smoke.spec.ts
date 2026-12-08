import { expect, test, type Page } from "@playwright/test";

const PAGES = ["/", "/how-it-works", "/benefits", "/membership", "/rewards", "/faq", "/about", "/contact", "/join", "/login", "/app", "/legal/terms", "/legal/draw-terms", "/legal/privacy", "/legal/cookies"];

for (const path of PAGES) {
  test(`${path} renders without horizontal scroll`, async ({ page }) => {
    await page.goto(path);
    await expect(page.locator("h1")).toBeVisible();
    await expect(page.getByText("Test mode: no real payments are taken")).toBeVisible();
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    expect(overflow).toBeLessThanOrEqual(0);
  });
}

async function signUp(page: Page, email: string) {
  await page.goto("/join");
  await page.fill("#firstName", "Ana");
  await page.fill("#lastName", "Silva");
  await page.fill("#email", email);
  await page.fill("#password", "a long test password");
  await page.fill("#dateOfBirth", "1990-05-01");
  await page.selectOption("#nation", "Wales");
  await page.getByRole("button", { name: "Continue" }).click();
  await expect(page).toHaveURL(/\/join\/checkout/);
}

const unique = () => `ana+${Date.now()}${Math.floor(Math.random() * 1e6)}@example.co.uk`;

test("join, pay, renew, fail, cancel", async ({ page }) => {
  await signUp(page, unique());
  await page.getByRole("button", { name: "Continue to secure payment" }).click();
  await expect(page.getByText("Please confirm you’ve read")).toBeVisible();
  await page.check("input[name=terms]");
  await page.getByRole("button", { name: "Continue to secure payment" }).click();

  await expect(page).toHaveURL(/\/sandbox\/pay\//);
  await page.getByRole("button", { name: /Pay with test card/ }).click();
  await expect(page.getByRole("heading", { name: /Welcome to the club, Ana/ })).toBeVisible();

  await page.goto("/account");
  await expect(page.getByText("Active", { exact: true })).toBeVisible();
  await expect(page.getByRole("cell", { name: "Paid" })).toHaveCount(1);

  await page.getByRole("button", { name: "Renewal succeeds" }).click();
  await expect(page.getByRole("cell", { name: "Paid" })).toHaveCount(2);
  await page.getByRole("button", { name: "Renewal fails" }).click();
  await expect(page.getByText("We couldn’t take your last payment.")).toBeVisible();

  await page.getByRole("link", { name: "Update card and pay" }).click();
  await page.check("input[name=terms]");
  await page.getByRole("button", { name: "Continue to secure payment" }).click();
  await page.getByRole("button", { name: /Pay with test card/ }).click();
  await page.goto("/account");
  await expect(page.getByText("Active", { exact: true })).toBeVisible();

  await page.getByRole("link", { name: "Cancel membership" }).click();
  await page.getByRole("button", { name: "Yes, cancel membership" }).click();
  await expect(page.getByText("Your membership is cancelled.")).toBeVisible();
  await expect(page.getByText("Ends soon")).toBeVisible();
});

test("declined first payment returns to checkout without access", async ({ page }) => {
  await signUp(page, unique());
  await page.check("input[name=terms]");
  await page.getByRole("button", { name: "Continue to secure payment" }).click();
  await page.getByRole("button", { name: "Simulate a declined card" }).click();
  await expect(page.getByText("Your payment didn’t go through")).toBeVisible();
});

test("sign-up refuses under-18s and duplicate emails; log in works", async ({ page, context }) => {
  await page.goto("/join");
  await page.fill("#firstName", "Sam");
  await page.fill("#lastName", "Young");
  await page.fill("#email", unique());
  await page.fill("#password", "a long test password");
  await page.fill("#dateOfBirth", `${new Date().getFullYear() - 16}-01-01`);
  await page.selectOption("#nation", "England");
  await page.getByRole("button", { name: "Continue" }).click();
  await expect(page.getByText("You need to be 18 or over to join.")).toBeVisible();

  const email = unique();
  await signUp(page, email);
  await context.clearCookies();
  await signUp(page, email).catch(() => {});
  await expect(page.getByText("There’s already an account with this email.")).toBeVisible();

  await page.goto("/login");
  await page.fill("#email", email);
  await page.fill("#password", "wrong password here");
  await page.getByRole("button", { name: "Log in" }).click();
  await expect(page.getByText("That email and password don’t match.")).toBeVisible();
  await page.fill("#password", "a long test password");
  await page.getByRole("button", { name: "Log in" }).click();
  await expect(page).toHaveURL(/\/account/);
});

test("buy prize draw tickets in test mode, then hit the per-person limit", async ({ page }) => {
  await page.goto("/rewards");
  await page.getByRole("link", { name: "£50,000 tax-free cash" }).click();
  await expect(page.getByText("£6.00 per ticket, VAT included")).toBeVisible();
  await signUp(page, unique());
  await page.goto("/rewards/example-tax-free-cash");

  await page.locator("[data-qty='3']").click();
  await expect(page.locator("[data-total]")).toHaveText("£18.00");
  await page.getByRole("button", { name: "One more ticket" }).click();
  await expect(page.locator("[data-total]")).toHaveText("£24.00");
  await page.getByRole("button", { name: "One fewer ticket" }).click();

  // Wrong answer is refused before payment.
  await page.getByLabel("10", { exact: true }).check();
  await page.check("input[name=confirm]");
  await page.getByRole("button", { name: /Buy 3 tickets · £18.00/ }).click();
  await expect(page.getByText("That answer isn’t right")).toBeVisible();

  await page.getByLabel("100", { exact: true }).check();
  await page.check("input[name=confirm]");
  await page.getByRole("button", { name: /Buy 3 tickets/ }).click();
  await expect(page).toHaveURL(/\/sandbox\/pay\//);
  await expect(page.getByText("£18.00")).toBeVisible();
  await page.getByRole("button", { name: /Pay with test card/ }).click();
  await expect(page.getByRole("heading", { name: /You’re in the draw, Ana/ })).toBeVisible();
  await expect(page.locator("[data-ticket-numbers]")).toContainText("#");

  await page.goto("/account");
  await expect(page.getByRole("heading", { name: "My tickets" })).toBeVisible();
  await expect(page.getByText("3 entries")).toBeVisible();
  await expect(page.getByText("Prize draw tickets ×3")).toBeVisible();

  // Declined payment: no tickets added.
  await page.goto("/rewards/example-tax-free-cash");
  await page.locator("[data-qty='10']").click();
  await page.getByLabel("100", { exact: true }).check();
  await page.check("input[name=confirm]");
  await page.getByRole("button", { name: /Buy 10 tickets/ }).click();
  await page.getByRole("button", { name: /Simulate a declined card/ }).click();
  await expect(page.getByText("Your payment didn’t go through")).toBeVisible();
  await expect(page.getByText("you already hold 3")).toBeVisible();

  // Fill up to the limit of 50: 10 + 10 + 10 + 10 + 7.
  for (const n of [10, 10, 10, 10, 7]) {
    await page.goto("/rewards/example-tax-free-cash");
    if (n === 7) {
      await page.locator("[data-qty='5']").click();
      await page.getByRole("button", { name: "One more ticket" }).click();
      await page.getByRole("button", { name: "One more ticket" }).click();
    } else await page.locator(`[data-qty='${n}']`).click();
    await page.getByLabel("100", { exact: true }).check();
    await page.check("input[name=confirm]");
    await page.getByRole("button", { name: new RegExp(`Buy ${n} tickets`) }).click();
    await page.getByRole("button", { name: /Pay with test card/ }).click();
    await expect(page.getByRole("heading", { name: /You’re in the draw/ })).toBeVisible();
  }
  await page.goto("/rewards/example-tax-free-cash");
  await expect(page.getByText("the maximum of 50 per person")).toBeVisible();
});

test("draw page shows the free postal entry route", async ({ page }) => {
  await page.goto("/rewards/example-dream-home");
  await expect(page.getByRole("heading", { name: "Enter for free by post" })).toBeVisible();
  await expect(page.getByText("exactly the same chance of winning")).toBeVisible();
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
  expect(overflow).toBeLessThanOrEqual(0);
});
