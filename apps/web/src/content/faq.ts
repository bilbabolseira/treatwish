import { DEFAULT_PLAN, PLANS, TICKET_PRICE_PENCE, formatGBP } from "@treatwish/core";

const price = formatGBP(DEFAULT_PLAN.pricePence);
const plus = formatGBP(PLANS.plus.pricePence);
const premium = formatGBP(PLANS.premium.pricePence);
const ticket = formatGBP(TICKET_PRICE_PENCE);

export type Faq = { q: string; a: string; group: "Membership" | "Benefits" | "Rewards" | "Your data" };

export const FAQS: Faq[] = [
  { group: "Membership", q: "How much does membership cost?", a: `Creating an account is free. Memberships are Essential at ${price}, Plus at ${plus} and Premium at ${premium} a month, VAT included, with no hidden fees and no contract.` },
  { group: "Membership", q: "What’s the difference between the memberships?", a: "All three include every member benefit and discount. Plus adds a ticket in every £1,000 weekly draw. Premium adds 3 weekly tickets and 2 tickets a month in the big draw for cars, homes or cash." },
  { group: "Membership", q: "Is there a contract?", a: "No. Membership renews monthly and you can cancel online at any time. You keep your benefits until the end of the month you’ve paid for." },
  { group: "Membership", q: "How do I cancel?", a: "Log in, go to My account and choose Cancel membership. It takes a couple of taps, with no phone calls or forms." },
  { group: "Membership", q: "Who can join?", a: "Adults aged 18 and over who live in England, Scotland or Wales." },
  { group: "Membership", q: "How do I pay?", a: "By debit or credit card, on our payment provider’s secure page. We never see or store your full card number." },
  { group: "Membership", q: "Is there an app?", a: "Yes. You join and manage your membership on the website, and the treatwish. app for iPhone and Android is where you use your benefits day to day, signed in with the same account." },
  { group: "Benefits", q: "Which brands and discounts are included?", a: "Member offers cover supermarkets, dining, shopping, travel, fuel, entertainment and more. We only ever show brands and discounts we have agreements with." },
  { group: "Rewards", q: "How do prize draws work?", a: "Pick a prize, answer one simple question and choose how many tickets you want, or claim your free entry. Your ticket numbers appear in your account straight away. Entries close one hour before the draw, and the winner is picked at random from every entry." },
  { group: "Rewards", q: "How much is a ticket?", a: `It depends on the draw and is always shown with VAT included: £2.99 in the £1,000 weekly draw, ${ticket} in the big cash and car draws, and £10 for a home. Every ticket in a draw costs the same; there are no fees or extras.` },
  { group: "Rewards", q: "Can I enter for free?", a: "Yes. You can claim one free entry in every draw, online with your free account or by post. A free entry has exactly the same chance of winning as a paid ticket." },
  { group: "Rewards", q: "What are my chances of winning?", a: "Your chance is your entries divided by the total number of entries when sales close. Each draw page shows the live number of entries and your chance right now." },
  { group: "Rewards", q: "Is there a limit on tickets?", a: "There’s no cap on the total number of entries, but each person can buy up to 100 tickets in a weekly draw and 150 in a big draw. Please only spend what you can afford." },
  { group: "Rewards", q: "Do I need a membership to enter?", a: "No. Anyone 18+ in England, Scotland or Wales can create a free account to buy tickets or claim a free entry. Plus and Premium memberships add tickets for you automatically." },
  { group: "Your data", q: "What do you do with my details?", a: "We use them to run your membership and, if you agree, to send you news and offers. We never sell your data. See our privacy policy for more." },
];
