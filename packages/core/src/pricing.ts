/** All money is held in integer pence to avoid floating point errors. */
export type Pence = number;

export interface Plan {
  id: "monthly";
  name: string;
  /** Price the member pays, VAT included. */
  pricePence: Pence;
  currency: "GBP";
  interval: "month";
}

export const UK_VAT_RATE = 0.2;

export const PLANS: Record<Plan["id"], Plan> = {
  monthly: {
    id: "monthly",
    name: "treatwish. Membership",
    pricePence: 1190,
    currency: "GBP",
    interval: "month",
  },
};

export const DEFAULT_PLAN = PLANS.monthly;

export function formatGBP(pence: Pence): string {
  return new Intl.NumberFormat("en-GB", { style: "currency", currency: "GBP" }).format(pence / 100);
}

/** Splits a VAT-inclusive amount into net and VAT, rounding VAT to the nearest penny. */
export function splitVat(grossPence: Pence, rate = UK_VAT_RATE): { net: Pence; vat: Pence } {
  if (!Number.isInteger(grossPence) || grossPence < 0) throw new Error("grossPence must be a non-negative integer");
  const net = Math.round(grossPence / (1 + rate));
  return { net, vat: grossPence - net };
}
