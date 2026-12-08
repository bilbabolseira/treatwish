import type { Pence } from "./pricing";

export type MembershipStatus = "none" | "pending" | "active" | "past_due" | "cancelled";

export interface Membership {
  status: MembershipStatus;
  planId: string;
  /** ISO date-time the current paid period ends (next renewal). */
  currentPeriodEnd: string | null;
  /** Member asked to cancel: stays active until currentPeriodEnd, then ends. */
  cancelAtPeriodEnd: boolean;
  providerSubscriptionId: string | null;
}

export const EMPTY_MEMBERSHIP: Membership = {
  status: "none",
  planId: "essential",
  currentPeriodEnd: null,
  cancelAtPeriodEnd: false,
  providerSubscriptionId: null,
};

/** Events every payment processor adapter must translate its own webhooks into. */
/** customerRef is the member id we pass to the processor at checkout; processors echo it back. */
export type PaymentEvent =
  | { type: "payment.succeeded"; customerRef?: string; subscriptionId: string; amountPence: Pence; paidAt: string; periodEnd: string; reference: string }
  | { type: "payment.failed"; customerRef?: string; subscriptionId: string; amountPence: Pence; failedAt: string; reason: string; reference: string }
  | { type: "subscription.cancelled"; subscriptionId: string; at: string };

/** One-off payments (prize draw tickets). orderId is our own order reference passed to the processor. */
export type OrderEvent =
  | { type: "order.paid"; orderId: string; amountPence: Pence; paidAt: string; reference: string }
  | { type: "order.failed"; orderId: string; amountPence: Pence; failedAt: string; reason: string; reference: string };

/** Adds calendar months, clamping to the month's last day (31 Jan + 1 month = 28/29 Feb). */
export function addMonths(iso: string, months = 1): string {
  const d = new Date(iso);
  const day = d.getUTCDate();
  const t = new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth() + months, 1, d.getUTCHours(), d.getUTCMinutes(), d.getUTCSeconds()));
  const last = new Date(Date.UTC(t.getUTCFullYear(), t.getUTCMonth() + 1, 0)).getUTCDate();
  t.setUTCDate(Math.min(day, last));
  return t.toISOString();
}

/** Pure state transition: membership + processor event -> new membership. */
export function applyPaymentEvent(m: Membership, e: PaymentEvent): Membership {
  if (m.providerSubscriptionId && m.providerSubscriptionId !== e.subscriptionId) return m;
  switch (e.type) {
    case "payment.succeeded":
      return { ...m, status: "active", currentPeriodEnd: e.periodEnd, providerSubscriptionId: e.subscriptionId };
    case "payment.failed":
      return { ...m, status: m.status === "active" || m.status === "past_due" ? "past_due" : "pending", providerSubscriptionId: e.subscriptionId };
    case "subscription.cancelled":
      return { ...m, status: "cancelled", cancelAtPeriodEnd: false };
  }
}

/** Whether the member can use benefits right now. */
export function hasAccess(m: Membership, now = new Date()): boolean {
  if (m.status === "active") return true;
  if (m.status === "cancelled" && m.currentPeriodEnd) return new Date(m.currentPeriodEnd) > now;
  return false;
}
