import { expect, test, type Page } from "@playwright/test";

const PAGES = ["/", "/how-it-works", "/benefits", "/membership", "/rewards", "/faq", "/about", "/contact", "/join", "/login", "/rewards/example-weekly-1000", "/app", "/legal/terms", "/legal/draw-terms", "/legal/privacy", "/legal/cookies"];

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
  await page.fill("#phone", "07700 900123");
  await page.fill("#password", "a long test password");
  await page.fill("#dateOfBirth", "1990-05-01");
  await page.selectOption("#nation", "Wales");
  await page.getByRole("button", { name: "Create my free account" }).click();
  await expect(page).toHaveURL(/\/join\/plans/);
}

async function choosePlan(page: Page, name: string) {
  await page.getByRole("link", { name: `Choose ${name}` }).click();
  await expect(page).toHaveURL(/\/join\/checkout\?plan=/);
}

const unique = () => `ana+${Date.now()}${Math.floor(Math.random() * 1e6)}@example.co.uk`;

test("join free, choose Premium, pay, renew, fail, cancel", async ({ page }) => {
  await signUp(page, unique());
  await choosePlan(page, "Premium");
  await expect(page.getByText("Premium membership, monthly")).toBeVisible();
  await page.getByRole("button", { name: "Continue to secure payment" }).click();
  await expect(page.getByText("Please confirm you’ve read")).toBeVisible();
  await page.check("input[name=terms]");
  await page.getByRole("button", { name: "Continue to secure payment" }).click();

  await expect(page).toHaveURL(/\/sandbox\/pay\//);
  await page.getByRole("button", { name: /Pay with test card/ }).click();
  await expect(page.getByRole("heading", { name: /Welcome to the club, Ana/ })).toBeVisible();

  await page.goto("/account");
  await expect(page.getByText("Active", { exact: true })).toBeVisible();
  await expect(page.getByText("Premium membership", { exact: true })).toBeVisible();
  await expect(page.getByRole("cell", { name: "Paid" })).toHaveCount(1);
  // Premium: 3 tickets in the weekly draw and 2 in the big draw closing next, added automatically.
  await expect(page.getByText(/3 entries \(3 from your membership\)/)).toBeVisible();
  await expect(page.getByText(/2 entries \(2 from your membership\)/)).toBeVisible();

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
  await choosePlan(page, "Essential");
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
  await page.fill("#phone", "07700 900123");
  await page.fill("#password", "a long test password");
  await page.fill("#dateOfBirth", `${new Date().getFullYear() - 16}-01-01`);
  await page.selectOption("#nation", "England");
  await page.getByRole("button", { name: "Create my free account" }).click();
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

test("free account: buy tickets, see the membership offer, hit the per-person limit", async ({ page }) => {
  await page.goto("/rewards");
  await page.getByRole("link", { name: "£50,000 tax-free cash" }).click();
  await expect(page.getByText("£6.00 per ticket, VAT included")).toBeVisible();
  await signUp(page, unique());
  await expect(page.locator("[data-plan=free]")).toBeVisible();
  await page.getByRole("link", { name: "Continue free" }).click();
  await expect(page.getByText("Free account", { exact: true }).first()).toBeVisible();

  await page.goto("/rewards/example-tax-free-cash");
  await page.locator("[data-qty='3']").click();
  await expect(page.locator("[data-total]")).toHaveText("£18.00");
  await expect(page.locator("[data-odds]")).toContainText("3 in ");
  await page.getByRole("button", { name: "One more ticket" }).click();
  await expect(page.locator("[data-total]")).toHaveText("£24.00");
  await page.getByRole("button", { name: "One fewer ticket" }).click();

  const buy = page.locator("[data-ticket-form]");
  await buy.getByLabel("10", { exact: true }).check();
  await buy.locator("input[name=confirm]").check();
  await page.getByRole("button", { name: /Buy 3 tickets · £18.00/ }).click();
  await expect(page.getByText("That answer isn’t right")).toBeVisible();

  await buy.getByLabel("100", { exact: true }).check();
  await page.getByRole("button", { name: /Buy 3 tickets/ }).click();
  await expect(page).toHaveURL(/\/sandbox\/pay\//);
  await expect(page.getByText("£18.00")).toBeVisible();
  await page.getByRole("button", { name: /Pay with test card/ }).click();
  await expect(page.getByRole("heading", { name: /You’re in the draw, Ana/ })).toBeVisible();
  await expect(page.locator("[data-ticket-numbers]")).toContainText("#");
  await expect(page.locator("[data-upsell]")).toBeVisible();

  await page.goto("/account");
  await expect(page.getByRole("heading", { name: "My tickets" })).toBeVisible();
  await expect(page.getByText("3 entries")).toBeVisible();
  await expect(page.getByText("Prize draw tickets ×3")).toBeVisible();
  await expect(page.getByRole("heading", { name: "Upgrade to a membership" })).toBeVisible();

  // Declined payment: no tickets added.
  await page.goto("/rewards/example-weekly-1000");
  await page.locator("[data-qty='20']").click();
  await buy.getByLabel("Seven").check();
  await buy.locator("input[name=confirm]").check();
  await page.getByRole("button", { name: /Buy 20 tickets · £59.80/ }).click();
  await page.getByRole("button", { name: /Simulate a declined card/ }).click();
  await expect(page.getByText("Your payment didn’t go through")).toBeVisible();

  // Weekly draw: limit of 100 paid tickets per person, in packs of 20.
  for (let i = 0; i < 5; i++) {
    await page.goto("/rewards/example-weekly-1000");
    await page.locator("[data-qty='20']").click();
    await buy.getByLabel("Seven").check();
    await buy.locator("input[name=confirm]").check();
    await page.getByRole("button", { name: /Buy 20 tickets/ }).click();
    await page.getByRole("button", { name: /Pay with test card/ }).click();
    await expect(page.getByRole("heading", { name: /You’re in the draw/ })).toBeVisible();
  }
  await page.goto("/rewards/example-weekly-1000");
  await expect(page.getByText("the maximum of 100 per person")).toBeVisible();
});

test("one free entry per person per draw, online", async ({ page }) => {
  await signUp(page, unique());
  await page.goto("/rewards/example-dream-home");
  await expect(page.getByRole("heading", { name: "Enter for free" })).toBeVisible();
  await expect(page.getByText("exactly the same chance of winning").first()).toBeVisible();
  const free = page.locator("[data-free-form]");
  await free.getByLabel("Kitchen").check();
  await free.locator("input[name=confirm]").check();
  await free.getByRole("button", { name: "Claim my free entry" }).click();
  await expect(page.getByText(/Your free entry for/)).toBeVisible();
  await page.goto("/rewards/example-dream-home");
  await expect(page.getByText("You’ve claimed your free entry for this draw.")).toBeVisible();
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
  expect(overflow).toBeLessThanOrEqual(0);
});
