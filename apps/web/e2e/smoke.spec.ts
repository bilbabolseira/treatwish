import { expect, test, type Page } from "@playwright/test";

const PAGES = ["/", "/how-it-works", "/benefits", "/membership", "/rewards", "/faq", "/about", "/contact", "/join", "/login", "/app", "/legal/terms", "/legal/privacy", "/legal/cookies"];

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
