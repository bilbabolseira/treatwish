import { TICKET_PRICE_PENCE, TICKET_SHORTCUTS, closesBefore, type Draw } from "@treatwish/core";
import { flags, testMode } from "@/lib/config";

/**
 * Draws shown on the site. Real draws are added here (later: the database) only once the prize is
 * secured and the draw's terms are approved. Example draws exist to test the journey and are only
 * ever shown in test mode, always labelled.
 */
/** Example dates move with the calendar so the test journey never expires: n days from today at 8pm UK. */
function inDays(n: number): string {
  const d = new Date();
  d.setUTCDate(d.getUTCDate() + n);
  d.setUTCHours(20, 0, 0, 0);
  return d.toISOString();
}

/** Next Sunday at 8pm UK (winter time), the weekly draw's slot. */
function nextSunday(): string {
  const d = new Date();
  d.setUTCHours(20, 0, 0, 0);
  const add = (7 - d.getUTCDay()) % 7;
  d.setUTCDate(d.getUTCDate() + add);
  if (d.getTime() - Date.now() < 2 * 3600_000) d.setUTCDate(d.getUTCDate() + 7);
  return d.toISOString();
}

const big = { kind: "big" as const, shortcuts: TICKET_SHORTCUTS, maxPerPerson: 150, opensAt: inDays(-7), example: true };

const exampleDraws = (): Draw[] => [
  {
    slug: "example-weekly-1000",
    kind: "weekly",
    title: "£1,000 weekly cash draw",
    summary: "£1,000 paid straight to your bank, drawn every Sunday at 8pm.",
    details: ["£1,000 paid by bank transfer", "A new draw every week, every Sunday at 8pm", "Plus and Premium members get tickets in every weekly draw automatically"],
    photo: "prizeCash",
    prizeValuePence: 100_000,
    ticketPricePence: 299,
    shortcuts: [5, 10, 20],
    maxPerPerson: 100,
    opensAt: inDays(-6),
    drawAt: nextSunday(),
    closesAt: closesBefore(nextSunday()),
    question: { question: "How many days are there in a week?", options: ["Five", "Seven", "Ten"], answer: "Seven" },
    example: true,
  },
  {
    ...big,
    slug: "example-dream-home",
    title: "A £750,000 dream home",
    summary: "A four-bedroom family home in the countryside, mortgage-free, or £600,000 cash.",
    details: [
      "Four bedrooms, open-plan kitchen and a large garden",
      "Fully furnished, with stamp duty and legal fees paid",
      "Mortgage-free: the home is yours outright",
      "Or take £600,000 cash instead",
    ],
    photo: "prizeHome",
    prizeValuePence: 75_000_000,
    cashAlternativePence: 60_000_000,
    ticketPricePence: 1000,
    drawAt: inDays(75),
    closesAt: closesBefore(inDays(75)),
    question: { question: "Which room in a home is usually used for cooking?", options: ["Bedroom", "Kitchen", "Bathroom"], answer: "Kitchen" },
  },
  {
    ...big,
    slug: "example-electric-suv",
    title: "A brand-new electric SUV",
    summary: "A premium electric SUV in deep plum, or £40,000 cash.",
    details: ["Premium all-electric SUV, delivered to your door in Great Britain", "First year’s insurance included", "Or take £40,000 cash instead"],
    photo: "prizeCar",
    prizeValuePence: 4_500_000,
    cashAlternativePence: 4_000_000,
    ticketPricePence: TICKET_PRICE_PENCE,
    drawAt: inDays(33),
    closesAt: closesBefore(inDays(33)),
    question: { question: "Which of these is a capital city?", options: ["Manchester", "London", "Leeds"], answer: "London" },
  },
  {
    ...big,
    slug: "example-tax-free-cash",
    title: "£50,000 tax-free cash",
    summary: "£50,000 paid straight into your bank account, to spend however you like.",
    details: ["£50,000 paid by bank transfer", "UK prize winnings are tax-free", "Clear the mortgage, buy a car or book the trip: it’s up to you"],
    photo: "prizeCash",
    prizeValuePence: 5_000_000,
    ticketPricePence: TICKET_PRICE_PENCE,
    drawAt: inDays(12),
    closesAt: closesBefore(inDays(12)),
    question: { question: "How many pence are there in one pound?", options: ["10", "100", "1,000"], answer: "100" },
  },
];

const REAL_DRAWS: Draw[] = [];

/** Draws can be entered in test mode (sandbox payments, example draws) or once draws are legally approved. */
export const drawsOpen = testMode || flags.drawsEnabled;

export function listDraws(): Draw[] {
  if (testMode) return [...REAL_DRAWS, ...exampleDraws()];
  return flags.drawsEnabled ? REAL_DRAWS : [];
}

export const findDraw = (slug: string) => listDraws().find((d) => d.slug === slug) ?? null;
