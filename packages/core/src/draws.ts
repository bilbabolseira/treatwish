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

/** Quick-pick quantities on the ticket selector. No bundle discounts: every ticket costs the same. */
export const TICKET_SHORTCUTS = [1, 3, 5, 10] as const;

export interface SkillQuestion {
  question: string;
  options: string[];
  answer: string;
}

export interface Draw {
  slug: string;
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
  ticketPricePence: Pence;
  /** Total entries accepted (paid + free). Fixed before the draw opens; never changed to create urgency. */
  maxEntries: number;
  maxPerPerson: number;
  opensAt: string;
  closesAt: string;
  question: SkillQuestion;
  /** Example draws exist only to test the site; they're always labelled and never shown when live. */
  example: boolean;
}

export type DrawState = "upcoming" | "open" | "sold_out" | "closed";

export function drawState(d: Draw, entriesSold: number, now = new Date()): DrawState {
  if (now < new Date(d.opensAt)) return "upcoming";
  if (now >= new Date(d.closesAt)) return "closed";
  if (entriesSold >= d.maxEntries) return "sold_out";
  return "open";
}

/** How many more tickets this person can buy now. */
export function ticketsAvailableTo(d: Draw, entriesSold: number, personHolds: number): number {
  return Math.max(0, Math.min(d.maxEntries - entriesSold, d.maxPerPerson - personHolds));
}

export type TicketCheck = { ok: true; totalPence: Pence } | { ok: false; error: string };

export function checkTicketPurchase(d: Draw, qty: number, entriesSold: number, personHolds: number, answer: string, now = new Date()): TicketCheck {
  const state = drawState(d, entriesSold, now);
  if (state !== "open") return { ok: false, error: state === "sold_out" ? "This draw has reached its maximum number of entries." : "This draw isn’t open for entries." };
  if (!Number.isInteger(qty) || qty < 1) return { ok: false, error: "Please choose how many tickets you’d like." };
  const available = ticketsAvailableTo(d, entriesSold, personHolds);
  if (qty > available) {
    return {
      ok: false,
      error: available === 0 ? `You’ve reached the limit of ${d.maxPerPerson} entries for this draw.` : `You can buy up to ${available} more ticket${available === 1 ? "" : "s"} for this draw.`,
    };
  }
  if (answer !== d.question.answer) return { ok: false, error: "That answer isn’t right. Please check the question and try again." };
  return { ok: true, totalPence: qty * d.ticketPricePence };
}

/** Odds with a given number of entries, at worst (when every entry is taken). */
export function worstOdds(d: Draw, tickets: number): string {
  if (tickets <= 0) return "";
  return `${tickets.toLocaleString("en-GB")} in ${d.maxEntries.toLocaleString("en-GB")}`;
}
