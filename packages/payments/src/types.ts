import type { PaymentEvent, Plan } from "@treatwish/core";

export interface CheckoutRequest {
  memberId: string;
  email: string;
  plan: Plan;
  /** Absolute URL the processor sends the member back to. */
  returnUrl: string;
}

/**
 * The only way the site talks to a payment processor. Card details are entered on the
 * processor's hosted page, never on ours (keeps PCI DSS scope at SAQ A).
 */
export interface PaymentProvider {
  readonly id: string;
  readonly live: boolean;
  startCheckout(req: CheckoutRequest): Promise<{ checkoutId: string; redirectUrl: string }>;
  /** Stops future renewals. The member keeps access until the paid period ends. */
  cancelSubscription(subscriptionId: string): Promise<void>;
  /** Verifies a webhook's signature and translates it into our events. Throws if invalid. */
  parseWebhook(rawBody: string, headers: Headers): Promise<PaymentEvent[]>;
}

export class PaymentsNotConfiguredError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "PaymentsNotConfiguredError";
  }
}
