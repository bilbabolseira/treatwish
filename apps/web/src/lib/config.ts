import { parseFlags } from "@treatwish/core";

export const flags = parseFlags(process.env);
export const testMode = flags.paymentsMode === "sandbox";
export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").replace(/\/$/, "");

export const primaryCta = { href: "/join", label: "Join the club" } as const;

export const nav = [
  { href: "/how-it-works", label: "How it works" },
  { href: "/benefits", label: "Benefits" },
  { href: "/membership", label: "Membership" },
  { href: "/rewards", label: "Rewards" },
  { href: "/faq", label: "FAQs" },
] as const;
