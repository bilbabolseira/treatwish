import { expect, test } from "@playwright/test";

const PAGES = ["/", "/how-it-works", "/benefits", "/membership", "/rewards", "/faq", "/about", "/contact", "/join", "/app", "/legal/terms", "/legal/privacy", "/legal/cookies"];

for (const path of PAGES) {
  test(`${path} renders without horizontal scroll`, async ({ page }) => {
    await page.goto(path);
    await expect(page.locator("h1")).toBeVisible();
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    expect(overflow).toBeLessThanOrEqual(0);
  });
}

test("waiting list sign-up", async ({ page }) => {
  await page.goto("/join");
  await page.fill("#email", "test@example.co.uk");
  await page.selectOption("#nation", "Scotland");
  for (const c of ["Fashion", "Cashback", "Technology"]) await page.getByRole("checkbox", { name: c }).check();
  await expect(page.getByRole("checkbox", { name: "Shopping" })).toBeDisabled();
  await page.check("input[name=over18]");
  await page.check("input[name=consent]");
  await page.click("button[type=submit]");
  await expect(page.getByText("You’re on the list.")).toBeVisible();
});

test("sign-up needs consent", async ({ page }) => {
  await page.goto("/join");
  await page.fill("#email", "test@example.co.uk");
  await page.selectOption("#nation", "England");
  await page.check("input[name=over18]");
  await page.click("button[type=submit]");
  await expect(page.getByText("Please tick the box")).toBeVisible();
});
