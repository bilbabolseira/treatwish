import { DEFAULT_PLAN, formatGBP } from "@treatwish/core";

const price = formatGBP(DEFAULT_PLAN.pricePence);

export type Faq = { q: string; a: string; group: "Membership" | "Benefits" | "Rewards" | "Your data" };

export const FAQS: Faq[] = [
  { group: "Membership", q: "How much does membership cost?", a: `One plan, ${price} a month, VAT included. Every benefit is included and there are no hidden fees.` },
  { group: "Membership", q: "Is there a contract?", a: "No. Membership renews monthly and you can cancel online at any time. You keep your benefits until the end of the month you’ve paid for." },
  { group: "Membership", q: "How do I cancel?", a: "Log in, go to My account and choose Cancel membership. It takes a couple of taps, with no phone calls or forms." },
  { group: "Membership", q: "Who can join?", a: "Adults aged 18 and over who live in England, Scotland or Wales." },
  { group: "Membership", q: "How do I pay?", a: "By debit or credit card, on our payment provider’s secure page. We never see or store your full card number." },
  { group: "Membership", q: "Is there an app?", a: "Yes. You join and manage your membership on the website, and the treatwish. app for iPhone and Android is where you use your benefits day to day, signed in with the same account." },
  { group: "Benefits", q: "Which brands and discounts are included?", a: "Member offers cover supermarkets, dining, shopping, travel, fuel, entertainment and more. We only ever show brands and discounts we have agreements with." },
  { group: "Rewards", q: "How do prize draws work?", a: "Each draw has its own published terms, closing date and winner selection process, and a genuine free way to enter. A draw only opens once the prize is secured." },
  { group: "Rewards", q: "Do I need to be a member to enter draws?", a: "No. Every draw has a free entry route open to eligible people whether or not they’re members." },
  { group: "Your data", q: "What do you do with my details?", a: "We use them to run your membership and, if you agree, to send you news and offers. We never sell your data. See our privacy policy for more." },
];
