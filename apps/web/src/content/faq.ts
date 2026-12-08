import { DEFAULT_PLAN, TICKET_PRICE_PENCE, formatGBP } from "@treatwish/core";

const price = formatGBP(DEFAULT_PLAN.pricePence);
const ticket = formatGBP(TICKET_PRICE_PENCE);
const ticket5 = formatGBP(TICKET_PRICE_PENCE * 5);

export type Faq = { q: string; a: string; group: "Membership" | "Benefits" | "Rewards" | "Your data" };

export const FAQS: Faq[] = [
  { group: "Membership", q: "How much does membership cost?", a: `One plan, ${price} a month, VAT included. Every benefit is included and there are no hidden fees.` },
  { group: "Membership", q: "Is there a contract?", a: "No. Membership renews monthly and you can cancel online at any time. You keep your benefits until the end of the month you’ve paid for." },
  { group: "Membership", q: "How do I cancel?", a: "Log in, go to My account and choose Cancel membership. It takes a couple of taps, with no phone calls or forms." },
  { group: "Membership", q: "Who can join?", a: "Adults aged 18 and over who live in England, Scotland or Wales." },
  { group: "Membership", q: "How do I pay?", a: "By debit or credit card, on our payment provider’s secure page. We never see or store your full card number." },
  { group: "Membership", q: "Is there an app?", a: "Yes. You join and manage your membership on the website, and the treatwish. app for iPhone and Android is where you use your benefits day to day, signed in with the same account." },
  { group: "Benefits", q: "Which brands and discounts are included?", a: "Member offers cover supermarkets, dining, shopping, travel, fuel, entertainment and more. We only ever show brands and discounts we have agreements with." },
  { group: "Rewards", q: "How do prize draws work?", a: `Pick a prize, answer one simple question and choose how many tickets you want. Each ticket costs ${ticket}, VAT included. Your ticket numbers appear in your account straight away, and after the draw closes the winner is picked at random from every entry.` },
  { group: "Rewards", q: "How much is a ticket?", a: `${ticket} per ticket, VAT included, whichever prize you choose. There are no bundles, fees or extras: 5 tickets cost ${ticket5}.` },
  { group: "Rewards", q: "Can I enter for free?", a: "Yes. Every draw has a free postal entry route with exactly the same chance of winning. The details are on each draw’s page and in our prize draw terms." },
  { group: "Rewards", q: "What are my chances of winning?", a: "Every draw has a fixed maximum number of entries, shown on its page. With 5 tickets in a draw of 5,000 entries, your odds are at worst 5 in 5,000, and better if fewer entries are taken." },
  { group: "Rewards", q: "Is there a limit on tickets?", a: "Yes. Each draw has a limit per person, shown on its page, so no one can buy unlimited entries. Please only spend what you can afford." },
  { group: "Rewards", q: "Do I need to be a member to enter draws?", a: "No. You need a treatwish. account to buy tickets, and anyone eligible can enter for free by post." },
  { group: "Your data", q: "What do you do with my details?", a: "We use them to run your membership and, if you agree, to send you news and offers. We never sell your data. See our privacy policy for more." },
];
