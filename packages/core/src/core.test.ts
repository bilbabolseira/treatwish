import { describe, expect, it } from "vitest";
import {
  TICKET_PRICE_PENCE, checkTicketPurchase, drawState, ticketGrossPence, ticketsAvailableTo, oddsNow, checkFreeEntry, closesBefore, PLANS, type Draw,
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
  const ok = { firstName: "Ana", lastName: "Silva", email: " Ana@Example.co.uk ", password: "correct horse battery", dateOfBirth: "1990-05-01", nation: "Wales", phone: "+44 7700 900123" };
  it("accepts a valid adult in Great Britain", () => {
    const r = signUpSchema.parse(ok);
    expect(r.email).toBe("ana@example.co.uk");
    expect(r.marketingEmail).toBe(false);
    expect(r.marketingSms).toBe(false);
    expect(r.phone).toBe("07700900123");
  });
  it("needs a UK mobile number", () => {
    expect(signUpSchema.safeParse({ ...ok, phone: "020 7946 0000" }).success).toBe(false);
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

describe("draws", () => {
  const d: Draw = {
    slug: "car", kind: "big", shortcuts: [1, 3, 5, 10], drawAt: "2027-01-01T01:00:00Z", title: "Car", summary: "", details: [], photo: "prizeCar", ticketPricePence: TICKET_PRICE_PENCE,
    maxEntries: 100, maxPerPerson: 10, opensAt: "2026-12-01T00:00:00Z", closesAt: "2027-01-01T00:00:00Z",
    question: { question: "2+2?", options: ["3", "4"], answer: "4" }, example: true,
  };
  const now = new Date("2026-12-10T00:00:00Z");
  it("prices tickets at £5 + 20% VAT = £6.00", () => {
    expect(ticketGrossPence(500, 0.2)).toBe(600);
    expect(TICKET_PRICE_PENCE).toBe(600);
  });
  it("knows when a draw is open, sold out or closed", () => {
    expect(drawState(d, 0, now)).toBe("open");
    expect(drawState(d, 100, now)).toBe("sold_out");
    expect(drawState(d, 0, new Date("2027-01-01T00:00:00Z"))).toBe("closed");
    expect(drawState(d, 0, new Date("2026-11-30T00:00:00Z"))).toBe("upcoming");
  });
  it("enforces per-person and total limits and the question", () => {
    expect(ticketsAvailableTo(d, 95, 0)).toBe(5);
    expect(ticketsAvailableTo(d, 0, 8)).toBe(2);
    expect(checkTicketPurchase(d, 3, 0, 0, "4", now)).toEqual({ ok: true, totalPence: 1800 });
    expect(checkTicketPurchase(d, 3, 0, 8, "4", now).ok).toBe(false);
    expect(checkTicketPurchase(d, 1, 0, 0, "3", now).ok).toBe(false);
    expect(checkTicketPurchase(d, 0, 0, 0, "4", now).ok).toBe(false);
  });
  it("has no cap when maxEntries is left out", () => {
    const open = { ...d, maxEntries: undefined };
    expect(drawState(open, 1_000_000, now)).toBe("open");
    expect(ticketsAvailableTo(open, 1_000_000, 0)).toBe(10);
  });
  it("closes sales one hour before the draw", () => {
    expect(closesBefore("2027-01-01T20:00:00.000Z")).toBe("2027-01-01T19:00:00.000Z");
  });
  it("allows one free entry per person", () => {
    expect(checkFreeEntry(d, 0, 0, "4", now).ok).toBe(true);
    expect(checkFreeEntry(d, 0, 1, "4", now).ok).toBe(false);
    expect(checkFreeEntry(d, 0, 0, "3", now).ok).toBe(false);
  });
  it("states the chance right now", () => {
    expect(oddsNow(5, 995)).toBe("5 in 1,000");
  });
  it("prices the three memberships", () => {
    expect([PLANS.essential.pricePence, PLANS.plus.pricePence, PLANS.premium.pricePence]).toEqual([1190, 1990, 3490]);
  });
});
