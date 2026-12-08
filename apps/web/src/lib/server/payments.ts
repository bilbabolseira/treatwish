import "server-only";
import { applyPaymentEvent, planFor, type OrderEvent, type PaymentEvent } from "@treatwish/core";
import { createProvider, SandboxProvider, type PaymentProvider } from "@treatwish/payments";
import { flags } from "../config";
import { getStore } from "./store";
import { ensurePlanEntries, grantMonthlyBigDrawTickets } from "./entries";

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
    const membership = applyPaymentEvent(member.membership, e);
    await store.updateMember(member.id, { membership });
    if (e.type === "payment.succeeded") {
      // Included tickets: big-draw tickets once per paid month, weekly tickets topped up straight away.
      await grantMonthlyBigDrawTickets({ ...member, membership });
      await ensurePlanEntries({ ...member, membership });
    }
    if (e.type !== "subscription.cancelled") {
      await store.addInvoice({
        reference: e.reference,
        memberId: member.id,
        date: e.type === "payment.succeeded" ? e.paidAt : e.failedAt,
        amountPence: e.amountPence,
        status: e.type === "payment.succeeded" ? "paid" : "failed",
        description: `treatwish. ${planFor(member.membership.planId).name} membership, monthly`,
      });
    }
  }
}

/** Applies one-off payment events (prize draw tickets). Safe to call twice. */
export async function handleOrderEvents(events: OrderEvent[]) {
  const store = getStore();
  for (const e of events) {
    if (!(await store.markEventProcessed(e.reference))) continue;
    const order = await store.getOrder(e.orderId);
    if (!order) {
      console.error("[payments] event for unknown order", e.type, e.orderId);
      continue;
    }
    if (e.type === "order.paid") await store.fulfilOrder(e.orderId, e.paidAt, e.reference);
    else await store.failOrder(e.orderId);
    await store.addInvoice({
      reference: e.reference,
      memberId: order.memberId,
      date: e.type === "order.paid" ? e.paidAt : e.failedAt,
      amountPence: e.amountPence,
      status: e.type === "order.paid" ? "paid" : "failed",
      description: `Prize draw tickets ×${order.quantity}`,
    });
  }
}
