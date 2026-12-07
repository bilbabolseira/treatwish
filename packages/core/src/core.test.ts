import { describe, expect, it } from "vitest";
import { DEFAULT_PLAN, formatGBP, splitVat, waitlistSchema, parseSiteMode } from "./index";

describe("pricing", () => {
  it("is £11.90 a month incl. VAT", () => {
    expect(DEFAULT_PLAN.pricePence).toBe(1190);
    expect(formatGBP(DEFAULT_PLAN.pricePence)).toBe("£11.90");
  });
  it("splits VAT so net + vat equals gross", () => {
    const { net, vat } = splitVat(1190);
    expect(net).toBe(992);
    expect(vat).toBe(198);
    expect(net + vat).toBe(1190);
  });
  it("rejects fractional pence", () => {
    expect(() => splitVat(11.9)).toThrow();
  });
});

describe("waitlist", () => {
  const ok = { email: " Ana@Example.co.uk ", nation: "England", over18: true, consent: true };
  it("accepts a minimal valid sign-up and normalises email", () => {
    const r = waitlistSchema.parse(ok);
    expect(r.email).toBe("ana@example.co.uk");
    expect(r.interests).toEqual([]);
  });
  it("requires consent and age", () => {
    expect(waitlistSchema.safeParse({ ...ok, consent: false }).success).toBe(false);
    expect(waitlistSchema.safeParse({ ...ok, over18: false }).success).toBe(false);
  });
  it("limits interests to 3 known categories", () => {
    expect(waitlistSchema.safeParse({ ...ok, interests: ["Fashion", "Cashback", "Technology", "Shopping"] }).success).toBe(false);
    expect(waitlistSchema.safeParse({ ...ok, interests: ["Casino"] }).success).toBe(false);
  });
});

describe("site mode", () => {
  it("defaults to prelaunch", () => {
    expect(parseSiteMode(undefined)).toBe("prelaunch");
    expect(parseSiteMode("live")).toBe("prelaunch");
    expect(parseSiteMode("open")).toBe("open");
  });
});
