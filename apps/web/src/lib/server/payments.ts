import "server-only";
import { applyPaymentEvent, type PaymentEvent } from "@treatwish/core";
import { createProvider, SandboxProvider, type PaymentProvider } from "@treatwish/payments";
import { flags } from "../config";
import { getStore } from "./store";

const g = globalThis as unknown as { __twProvider?: PaymentProvider };

export function getProvider(): PaymentProvider {
  return (g.__twProvider ??= createProvider(flags.paymentsMode, process.env.PAYMENTS_PROCESSOR));
}

export function getSandbox(): SandboxProvider | null {
  const p = getProvider();
  return p instanceof SandboxProvider ? p : null;
}

/** Applies processor events to members. Safe to call twice with the same event. */
export async function handlePaymentEvents(events: PaymentEvent[]) {
  const store = getStore();
  for (const e of events) {
    const ref = e.type === "subscription.cancelled" ? `cancel:${e.subscriptionId}` : e.reference;
    if (!(await store.markEventProcessed(ref))) continue;
    const byRef = e.type !== "subscription.cancelled" && e.customerRef ? await store.getMember(e.customerRef) : null;
    const member = (await store.findMemberBySubscription(e.subscriptionId)) ?? byRef;
    if (!member) {
      console.error("[payments] event for unknown member", e.type, e.subscriptionId);
      continue;
    }
    await store.updateMember(member.id, { membership: applyPaymentEvent(member.membership, e) });
    if (e.type !== "subscription.cancelled") {
      await store.addInvoice({
        reference: e.reference,
        memberId: member.id,
        date: e.type === "payment.succeeded" ? e.paidAt : e.failedAt,
        amountPence: e.amountPence,
        status: e.type === "payment.succeeded" ? "paid" : "failed",
        description: "treatwish. Membership, monthly",
      });
    }
  }
}
