import { parseSiteMode } from "@treatwish/core";

export const siteMode = parseSiteMode(process.env.NEXT_PUBLIC_SITE_MODE);
export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").replace(/\/$/, "");

/** Main call to action. Until membership opens it always leads to the waiting list. */
export const primaryCta =
  siteMode === "open"
    ? { href: "/join", label: "Become a member" }
    : { href: "/join", label: "Join the waiting list" };

export const nav = [
  { href: "/how-it-works", label: "How it works" },
  { href: "/benefits", label: "Benefits" },
  { href: "/membership", label: "Membership" },
  { href: "/rewards", label: "Rewards" },
  { href: "/faq", label: "FAQs" },
] as const;
