import { addMonths, type OrderEvent, type PaymentEvent, type Plan } from "@treatwish/core";
import type { CheckoutRequest, OneOffCheckoutRequest, PaymentProvider } from "./types";

export type SandboxOutcome = "succeed" | "decline";

interface SandboxOrderCheckout {
  id: string;
  kind: "order";
  memberId: string;
  orderId: string;
  amountPence: number;
  description: string;
  returnUrl: string;
  completed: boolean;
}

interface SandboxCheckout {
  id: string;
  kind?: "subscription";
  memberId: string;
  plan: Plan;
  returnUrl: string;
  subscriptionId: string;
  completed: boolean;
}

interface SandboxSubscription {
  id: string;
  memberId: string;
  plan: Plan;
  periodEnd: string | null;
  cancelled: boolean;
}

const rid = (p: string) => `${p}_test_${crypto.randomUUID().replace(/-/g, "").slice(0, 18)}`;

/**
 * Fake processor for development and test mode. Behaves like a hosted-checkout processor:
 * startCheckout returns a URL for our own test payment page, which then calls complete().
 * No money moves and no card data is collected.
 */
export class SandboxProvider implements PaymentProvider {
  readonly id = "sandbox";
  readonly live = false;
  private checkouts = new Map<string, SandboxCheckout>();
  private subs = new Map<string, SandboxSubscription>();
  private orders = new Map<string, SandboxOrderCheckout>();

  constructor(private readonly payPagePath = "/sandbox/pay") {}

  async startCheckout(req: CheckoutRequest) {
    const id = rid("cs");
    this.checkouts.set(id, { id, memberId: req.memberId, plan: req.plan, returnUrl: req.returnUrl, subscriptionId: rid("sub"), completed: false });
    return { checkoutId: id, redirectUrl: `${this.payPagePath}/${id}` };
  }

  getCheckout(id: string) {
    const c = this.checkouts.get(id);
    return c ? { ...c } : null;
  }

  async startOneOffCheckout(req: OneOffCheckoutRequest) {
    const id = rid("cs");
    this.orders.set(id, { id, kind: "order", memberId: req.memberId, orderId: req.orderId, amountPence: req.amountPence, description: req.description, returnUrl: req.returnUrl, completed: false });
    return { checkoutId: id, redirectUrl: `${this.payPagePath}/${id}` };
  }

  getOrderCheckout(id: string) {
    const c = this.orders.get(id);
    return c ? { ...c } : null;
  }

  completeOrder(checkoutId: string, outcome: SandboxOutcome, now = new Date()): { events: OrderEvent[]; returnUrl: string; orderId: string } {
    const c = this.orders.get(checkoutId);
    if (!c) throw new Error("Unknown checkout");
    if (c.completed) return { events: [], returnUrl: c.returnUrl, orderId: c.orderId };
    c.completed = true;
    const at = now.toISOString();
    const events: OrderEvent[] =
      outcome === "decline"
        ? [{ type: "order.failed", orderId: c.orderId, amountPence: c.amountPence, failedAt: at, reason: "Card declined (test)", reference: rid("pay") }]
        : [{ type: "order.paid", orderId: c.orderId, amountPence: c.amountPence, paidAt: at, reference: rid("pay") }];
    return { events, returnUrl: c.returnUrl, orderId: c.orderId };
  }

  /** Called by the test payment page. Returns the events a real processor would send by webhook. */
  complete(checkoutId: string, outcome: SandboxOutcome, now = new Date()): { events: PaymentEvent[]; returnUrl: string } {
    const c = this.checkouts.get(checkoutId);
    if (!c) throw new Error("Unknown checkout");
    if (c.completed) return { events: [], returnUrl: c.returnUrl };
    c.completed = true;
    const at = now.toISOString();
    if (outcome === "decline") {
      return {
        returnUrl: c.returnUrl,
        events: [{ type: "payment.failed", customerRef: c.memberId, subscriptionId: c.subscriptionId, amountPence: c.plan.pricePence, failedAt: at, reason: "Card declined (test)", reference: rid("pay") }],
      };
    }
    const periodEnd = addMonths(at);
    this.subs.set(c.subscriptionId, { id: c.subscriptionId, memberId: c.memberId, plan: c.plan, periodEnd, cancelled: false });
    return {
      returnUrl: c.returnUrl,
      events: [{ type: "payment.succeeded", customerRef: c.memberId, subscriptionId: c.subscriptionId, amountPence: c.plan.pricePence, paidAt: at, periodEnd, reference: rid("pay") }],
    };
  }

  /** Test helper: runs the next renewal now, as if the period had ended. */
  simulateRenewal(subscriptionId: string, outcome: SandboxOutcome, now = new Date()): PaymentEvent[] {
    const s = this.subs.get(subscriptionId);
    if (!s) throw new Error("Unknown subscription");
    const at = now.toISOString();
    if (s.cancelled) return [{ type: "subscription.cancelled", subscriptionId, at }];
    if (outcome === "decline") {
      return [{ type: "payment.failed", subscriptionId, amountPence: s.plan.pricePence, failedAt: at, reason: "Card declined (test)", reference: rid("pay") }];
    }
    s.periodEnd = addMonths(s.periodEnd && s.periodEnd > at ? s.periodEnd : at);
    return [{ type: "payment.succeeded", subscriptionId, amountPence: s.plan.pricePence, paidAt: at, periodEnd: s.periodEnd, reference: rid("pay") }];
  }

  async cancelSubscription(subscriptionId: string) {
    const s = this.subs.get(subscriptionId);
    if (s) s.cancelled = true;
  }

  async parseWebhook(): Promise<(PaymentEvent | OrderEvent)[]> {
    throw new Error("The sandbox delivers events directly, not by webhook.");
  }
}
