import { describe, expect, it } from "vitest";
import { DEFAULT_PLAN, EMPTY_MEMBERSHIP, applyPaymentEvent } from "@treatwish/core";
import { SandboxProvider, createProvider, PaymentsNotConfiguredError } from "./index";

const req = { memberId: "m1", email: "a@b.co.uk", plan: DEFAULT_PLAN, returnUrl: "/join/welcome" };

describe("sandbox provider", () => {
  it("runs checkout, renewal, failure and cancellation", async () => {
    const p = new SandboxProvider();
    const { checkoutId, redirectUrl } = await p.startCheckout(req);
    expect(redirectUrl).toBe(`/sandbox/pay/${checkoutId}`);
    const { events } = p.complete(checkoutId, "succeed", new Date("2026-12-07T12:00:00Z"));
    let m = events.reduce(applyPaymentEvent, EMPTY_MEMBERSHIP);
    expect(m.status).toBe("active");
    expect(m.currentPeriodEnd).toBe("2027-01-07T12:00:00.000Z");
    expect(p.complete(checkoutId, "succeed").events).toEqual([]); // idempotent

    m = p.simulateRenewal(m.providerSubscriptionId!, "succeed", new Date("2027-01-07T12:00:00Z")).reduce(applyPaymentEvent, m);
    expect(m.currentPeriodEnd).toBe("2027-02-07T12:00:00.000Z");
    m = p.simulateRenewal(m.providerSubscriptionId!, "decline").reduce(applyPaymentEvent, m);
    expect(m.status).toBe("past_due");

    await p.cancelSubscription(m.providerSubscriptionId!);
    m = p.simulateRenewal(m.providerSubscriptionId!, "succeed").reduce(applyPaymentEvent, m);
    expect(m.status).toBe("cancelled");
  });
  it("a declined first payment leaves the membership pending", async () => {
    const p = new SandboxProvider();
    const { checkoutId } = await p.startCheckout(req);
    expect(p.complete(checkoutId, "decline").events.reduce(applyPaymentEvent, EMPTY_MEMBERSHIP).status).toBe("pending");
  });
});

describe("one-off orders", () => {
  it("pays or declines once", async () => {
    const p = new SandboxProvider();
    const { checkoutId } = await p.startOneOffCheckout({ memberId: "m1", email: "a@b.co.uk", orderId: "o1", amountPence: 1800, description: "3 tickets", returnUrl: "/x" });
    const r = p.completeOrder(checkoutId, "succeed");
    expect(r.events[0]).toMatchObject({ type: "order.paid", orderId: "o1", amountPence: 1800 });
    expect(p.completeOrder(checkoutId, "succeed").events).toEqual([]);
  });
});

describe("createProvider", () => {
  it("refuses live mode until an approved adapter exists", () => {
    expect(() => createProvider("live", "cashflows")).toThrow(PaymentsNotConfiguredError);
    expect(createProvider("sandbox", undefined).live).toBe(false);
  });
});
