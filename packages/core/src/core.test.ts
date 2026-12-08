import { describe, expect, it } from "vitest";
import {
  DEFAULT_PLAN, EMPTY_MEMBERSHIP, addMonths, ageOn, applyPaymentEvent, formatGBP, hasAccess, parseFlags, signUpSchema, splitVat,
} from "./index";

describe("pricing", () => {
  it("is £11.90 a month incl. VAT", () => {
    expect(DEFAULT_PLAN.pricePence).toBe(1190);
    expect(formatGBP(DEFAULT_PLAN.pricePence)).toBe("£11.90");
  });
  it("splits VAT so net + vat equals gross", () => {
    expect(splitVat(1190)).toEqual({ net: 992, vat: 198 });
  });
  it("rejects fractional pence", () => expect(() => splitVat(11.9)).toThrow());
});

describe("flags", () => {
  it("stays in sandbox unless live is explicitly approved", () => {
    expect(parseFlags({}).paymentsMode).toBe("sandbox");
    expect(parseFlags({ PAYMENTS_MODE: "live" }).paymentsMode).toBe("sandbox");
    expect(parseFlags({ PAYMENTS_MODE: "live", PAYMENTS_LIVE_APPROVED: "true" }).paymentsMode).toBe("live");
  });
  it("hides partner brands until the supplier contract is signed", () => {
    expect(parseFlags({ SHOW_PARTNER_BRANDS: "true" }).showPartnerBrands).toBe(false);
    expect(parseFlags({ SHOW_PARTNER_BRANDS: "true", SUPPLIER_CONTRACT_SIGNED: "true" }).showPartnerBrands).toBe(true);
  });
  it("keeps draws closed without legal approval", () => {
    expect(parseFlags({ DRAWS_ENABLED: "true" }).drawsEnabled).toBe(false);
    expect(parseFlags({ DRAWS_ENABLED: "true", DRAWS_LEGAL_APPROVED: "true" }).drawsEnabled).toBe(true);
  });
});

describe("sign up", () => {
  const ok = { firstName: "Ana", lastName: "Silva", email: " Ana@Example.co.uk ", password: "correct horse battery", dateOfBirth: "1990-05-01", nation: "Wales" };
  it("accepts a valid adult in Great Britain", () => {
    const r = signUpSchema.parse(ok);
    expect(r.email).toBe("ana@example.co.uk");
    expect(r.marketing).toBe(false);
  });
  it("refuses under-18s, Northern Ireland and short passwords", () => {
    const y = new Date().getFullYear() - 17;
    expect(signUpSchema.safeParse({ ...ok, dateOfBirth: `${y}-01-01` }).success).toBe(false);
    expect(signUpSchema.safeParse({ ...ok, nation: "Northern Ireland" }).success).toBe(false);
    expect(signUpSchema.safeParse({ ...ok, password: "short" }).success).toBe(false);
  });
  it("counts age by birthday", () => {
    expect(ageOn("2000-12-08", new Date(2018, 11, 7))).toBe(17);
    expect(ageOn("2000-12-07", new Date(2018, 11, 7))).toBe(18);
  });
});

describe("membership", () => {
  it("adds months, clamping to month end", () => {
    expect(addMonths("2027-01-31T10:00:00.000Z")).toBe("2027-02-28T10:00:00.000Z");
    expect(addMonths("2026-12-07T10:00:00.000Z")).toBe("2027-01-07T10:00:00.000Z");
  });
  it("activates on payment, goes past due on failed renewal, recovers", () => {
    const paid = applyPaymentEvent(EMPTY_MEMBERSHIP, { type: "payment.succeeded", subscriptionId: "s1", amountPence: 1190, paidAt: "x", periodEnd: "2027-01-07T00:00:00.000Z", reference: "r1" });
    expect(paid.status).toBe("active");
    const failed = applyPaymentEvent(paid, { type: "payment.failed", subscriptionId: "s1", amountPence: 1190, failedAt: "x", reason: "declined", reference: "r2" });
    expect(failed.status).toBe("past_due");
    const first = applyPaymentEvent(EMPTY_MEMBERSHIP, { type: "payment.failed", subscriptionId: "s2", amountPence: 1190, failedAt: "x", reason: "declined", reference: "r3" });
    expect(first.status).toBe("pending");
  });
  it("ignores events for another subscription", () => {
    const m = { ...EMPTY_MEMBERSHIP, status: "active" as const, providerSubscriptionId: "s1" };
    expect(applyPaymentEvent(m, { type: "subscription.cancelled", subscriptionId: "other", at: "x" })).toBe(m);
  });
  it("keeps access until the end of a cancelled period", () => {
    const m = { ...EMPTY_MEMBERSHIP, status: "cancelled" as const, currentPeriodEnd: "2027-01-07T00:00:00.000Z" };
    expect(hasAccess(m, new Date("2027-01-01"))).toBe(true);
    expect(hasAccess(m, new Date("2027-01-08"))).toBe(false);
  });
});
