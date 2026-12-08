import { UK_VAT_RATE, type Pence } from "./pricing";

/**
 * Prize draws. Ticket price is set as a net amount plus VAT and always shown to people as the
 * final, VAT-inclusive price. Whether VAT applies to paid entries must be confirmed by an accountant;
 * change TICKET_NET_PENCE / vatRate here, nowhere else.
 */
export const TICKET_NET_PENCE: Pence = 500;
export const TICKET_VAT_RATE = UK_VAT_RATE;

export function ticketGrossPence(netPence: Pence = TICKET_NET_PENCE, vatRate = TICKET_VAT_RATE): Pence {
  return Math.round(netPence * (1 + vatRate));
}

export const TICKET_PRICE_PENCE = ticketGrossPence(); // £6.00

/** Default quick-pick quantities. Each draw can set its own (the weekly draw sells in packs). No bundle discounts. */
export const TICKET_SHORTCUTS = [1, 3, 5, 10] as const;

/** Sales and free entries close this long before the draw takes place. */
export const CLOSE_BEFORE_DRAW_MS = 60 * 60 * 1000;
export const closesBefore = (drawAt: string): string => new Date(new Date(drawAt).getTime() - CLOSE_BEFORE_DRAW_MS).toISOString();

/** Free entries per person per draw (online or by post). */
export const FREE_ENTRIES_PER_PERSON = 1;

export interface SkillQuestion {
  question: string;
  options: string[];
  answer: string;
}

export interface Draw {
  slug: string;
  /** weekly: the recurring cash draw that plan tickets go into each week; big: cars, homes, large cash. */
  kind: "weekly" | "big";
  title: string;
  /** One-line prize summary for cards. */
  summary: string;
  /** Prize details shown on the draw page. */
  details: string[];
  /** Key into the site's photo slots. */
  photo: string;
  /** Approximate retail value of the prize, if stated. */
  prizeValuePence?: Pence;
  cashAlternativePence?: Pence;
  /** VAT-inclusive price of one ticket. */
  ticketPricePence: Pence;
  shortcuts: readonly number[];
  /** Optional cap on total entries. Leave out for no cap (sales simply close before the draw). Never changed once open. */
  maxEntries?: number;
  /** Most paid tickets one person can buy in this draw. */
  maxPerPerson: number;
  opensAt: string;
  /** When sales and free entries close: one hour before drawAt. Fixed from day one, never extended. */
  closesAt: string;
  /** When the winner is picked. */
  drawAt: string;
  question: SkillQuestion;
  /** Example draws exist only to test the site; they're always labelled and never shown when live. */
  example: boolean;
}

export type DrawState = "upcoming" | "open" | "sold_out" | "closed";

export function drawState(d: Draw, entriesSold: number, now = new Date()): DrawState {
  if (now < new Date(d.opensAt)) return "upcoming";
  if (now >= new Date(d.closesAt)) return "closed";
  if (d.maxEntries !== undefined && entriesSold >= d.maxEntries) return "sold_out";
  return "open";
}

/** How many more paid tickets this person can buy now. */
export function ticketsAvailableTo(d: Draw, entriesSold: number, paidHeld: number): number {
  const left = d.maxEntries === undefined ? Infinity : d.maxEntries - entriesSold;
  return Math.max(0, Math.min(left, d.maxPerPerson - paidHeld));
}

export type TicketCheck = { ok: true; totalPence: Pence } | { ok: false; error: string };

export function checkTicketPurchase(d: Draw, qty: number, entriesSold: number, paidHeld: number, answer: string, now = new Date()): TicketCheck {
  const state = drawState(d, entriesSold, now);
  if (state !== "open") return { ok: false, error: state === "sold_out" ? "This draw has reached its maximum number of entries." : "This draw isn’t open for entries." };
  if (!Number.isInteger(qty) || qty < 1) return { ok: false, error: "Please choose how many tickets you’d like." };
  const available = ticketsAvailableTo(d, entriesSold, paidHeld);
  if (qty > available) {
    return {
      ok: false,
      error: available === 0 ? `You’ve reached the limit of ${d.maxPerPerson} tickets for this draw.` : `You can buy up to ${available} more ticket${available === 1 ? "" : "s"} for this draw.`,
    };
  }
  if (answer !== d.question.answer) return { ok: false, error: "That answer isn’t right. Please check the question and try again." };
  return { ok: true, totalPence: qty * d.ticketPricePence };
}

export function checkFreeEntry(d: Draw, entriesSold: number, freeHeld: number, answer: string, now = new Date()): { ok: true } | { ok: false; error: string } {
  if (drawState(d, entriesSold, now) !== "open") return { ok: false, error: "This draw isn’t open for entries." };
  if (freeHeld >= FREE_ENTRIES_PER_PERSON) return { ok: false, error: "You’ve already claimed your free entry for this draw." };
  if (answer !== d.question.answer) return { ok: false, error: "That answer isn’t right. Please check the question and try again." };
  return { ok: true };
}

/** Chance right now with a number of entries: tickets in (entries so far + these). It changes as more people enter. */
export function oddsNow(tickets: number, entriesSoFar: number): string {
  if (tickets <= 0) return "";
  return `${tickets.toLocaleString("en-GB")} in ${(entriesSoFar + tickets).toLocaleString("en-GB")}`;
}
