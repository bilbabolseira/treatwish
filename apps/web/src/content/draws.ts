import { TICKET_PRICE_PENCE, type Draw } from "@treatwish/core";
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

const exampleDraws = (): Draw[] => [
  {
    slug: "example-electric-suv",
    title: "A brand-new electric SUV",
    summary: "A premium electric SUV in deep plum, or £40,000 cash.",
    details: ["Premium all-electric SUV, delivered to your door in Great Britain", "First year’s insurance included", "Or take £40,000 cash instead"],
    photo: "prizeCar",
    prizeValuePence: 4_500_000,
    cashAlternativePence: 4_000_000,
    ticketPricePence: TICKET_PRICE_PENCE,
    maxEntries: 19_999,
    maxPerPerson: 50,
    opensAt: inDays(-7),
    closesAt: inDays(54),
    question: { question: "Which of these is a capital city?", options: ["Manchester", "London", "Leeds"], answer: "London" },
    example: true,
  },
  {
    slug: "example-villa-week",
    title: "A week in a Mediterranean villa",
    summary: "Seven nights for four in a sea-view villa with a private pool, flights included.",
    details: ["Seven nights for up to four people", "Private infinity pool and sea views", "Return flights from a UK airport", "Or take £8,000 cash instead"],
    photo: "prizeTravel",
    prizeValuePence: 900_000,
    cashAlternativePence: 800_000,
    ticketPricePence: TICKET_PRICE_PENCE,
    maxEntries: 4_999,
    maxPerPerson: 50,
    opensAt: inDays(-7),
    closesAt: inDays(33),
    question: { question: "How many days are there in a week?", options: ["Five", "Seven", "Ten"], answer: "Seven" },
    example: true,
  },
  {
    slug: "example-balloon-flight",
    title: "Sunrise balloon flight for two",
    summary: "A champagne hot air balloon flight over the countryside for two.",
    details: ["Sunrise flight for two people", "Champagne toast and flight certificate", "Flights from sites across Great Britain", "Or take £600 cash instead"],
    photo: "prizeExperience",
    prizeValuePence: 70_000,
    cashAlternativePence: 60_000,
    ticketPricePence: TICKET_PRICE_PENCE,
    maxEntries: 999,
    maxPerPerson: 25,
    opensAt: inDays(-7),
    closesAt: inDays(12),
    question: { question: "What colour is a clear daytime sky?", options: ["Blue", "Green", "Purple"], answer: "Blue" },
    example: true,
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
