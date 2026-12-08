/** All money is held in integer pence to avoid floating point errors. */
export type Pence = number;

export type PlanId = "essential" | "plus" | "premium";

export interface Plan {
  id: PlanId;
  name: string;
  /** Price the member pays, VAT included. */
  pricePence: Pence;
  currency: "GBP";
  interval: "month";
  /** One line for plan cards. */
  tagline: string;
  /** Tickets added automatically to each weekly draw while the membership is active. */
  weeklyDrawTickets: number;
  /** Tickets added to the main (big) draw for each paid month. */
  bigDrawTicketsPerMonth: number;
}

export const UK_VAT_RATE = 0.2;

/** Paid memberships. A free account (no plan) can still buy tickets and claim free entries. */
export const PLANS: Record<PlanId, Plan> = {
  essential: {
    id: "essential",
    name: "Essential",
    pricePence: 1190,
    currency: "GBP",
    interval: "month",
    tagline: "Every member benefit and discount.",
    weeklyDrawTickets: 0,
    bigDrawTicketsPerMonth: 0,
  },
  plus: {
    id: "plus",
    name: "Plus",
    pricePence: 1990,
    currency: "GBP",
    interval: "month",
    tagline: "Every benefit, plus a ticket in every weekly draw.",
    weeklyDrawTickets: 1,
    bigDrawTicketsPerMonth: 0,
  },
  premium: {
    id: "premium",
    name: "Premium",
    pricePence: 3490,
    currency: "GBP",
    interval: "month",
    tagline: "Every benefit, 3 weekly tickets and 2 big-draw tickets a month.",
    weeklyDrawTickets: 3,
    bigDrawTicketsPerMonth: 2,
  },
};

export const PLAN_LIST: Plan[] = [PLANS.essential, PLANS.plus, PLANS.premium];
export const DEFAULT_PLAN = PLANS.essential;
export const isPlanId = (v: string): v is PlanId => v in PLANS;
export const planFor = (id: string): Plan => (isPlanId(id) ? PLANS[id] : DEFAULT_PLAN);

export function formatGBP(pence: Pence): string {
  return new Intl.NumberFormat("en-GB", { style: "currency", currency: "GBP" }).format(pence / 100);
}

/** Splits a VAT-inclusive amount into net and VAT, rounding VAT to the nearest penny. */
export function splitVat(grossPence: Pence, rate = UK_VAT_RATE): { net: Pence; vat: Pence } {
  if (!Number.isInteger(grossPence) || grossPence < 0) throw new Error("grossPence must be a non-negative integer");
  const net = Math.round(grossPence / (1 + rate));
  return { net, vat: grossPence - net };
}
