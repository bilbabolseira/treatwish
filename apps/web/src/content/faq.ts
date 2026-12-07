import { DEFAULT_PLAN, formatGBP } from "@treatwish/core";

const price = formatGBP(DEFAULT_PLAN.pricePence);

export type Faq = { q: string; a: string; group: "Membership" | "Benefits" | "Rewards" | "Your data" };

/** Pre-launch answers. Update when membership opens, partners are confirmed or draws are approved. */
export const FAQS: Faq[] = [
  { group: "Membership", q: "Is treatwish. open yet?", a: "Not yet. We’re building the club now and testing interest before we launch. Joining the waiting list is the best way to hear when it opens." },
  { group: "Membership", q: "Will I be charged anything today?", a: "No. Joining the waiting list is free and doesn’t commit you to anything. We don’t take any payment details." },
  { group: "Membership", q: "How much will membership cost?", a: `We’re planning a single membership at ${price} a month, VAT included. We’ll confirm the final price and full terms before anyone is asked to sign up.` },
  { group: "Membership", q: "How will cancelling work?", a: "You’ll be able to cancel online from your account in a couple of taps, without having to call or email us. The full cancellation terms will be published before membership opens." },
  { group: "Membership", q: "Who can join?", a: "treatwish. is planned for adults aged 18 and over living in England, Scotland and Wales." },
  { group: "Membership", q: "Will there be an app?", a: "Yes. The website is where you’ll join and manage your membership, and the treatwish. app for iPhone and Android is where you’ll use your benefits day to day. We’ll share more nearer launch." },
  { group: "Benefits", q: "Which brands and discounts will be included?", a: "We’re in conversations with benefit providers now. We’ll only name brands, partners and discounts once they’re confirmed, so you know exactly what you’re getting." },
  { group: "Rewards", q: "Will there be prize draws?", a: "We plan to introduce prize draws at a later stage, once the legal set-up is in place. Each draw will have its own terms, a closing date and a genuine free way to enter. No draws are running yet." },
  { group: "Rewards", q: "Will I need to be a member to enter draws?", a: "No. When draws launch, there will be a free entry route open to eligible people whether or not they’re members." },
  { group: "Your data", q: "What will you do with my details?", a: "We’ll use your email to tell you about the launch, and your answers to shape the club. We won’t sell your details. You can unsubscribe or ask us to delete your data at any time. See our privacy policy for more." },
];
