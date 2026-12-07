import Link from "next/link";
import type { ReactNode } from "react";
import { BENEFIT_CATEGORIES, DEFAULT_PLAN, formatGBP } from "@treatwish/core";
import { primaryCta, siteMode } from "@/lib/config";
import type { Faq } from "@/content/faq";
import { Icon, Star, type LineIconName } from "./icons";

export const PRICE = formatGBP(DEFAULT_PLAN.pricePence);

export function PageHero({ eyebrow, title, children }: { eyebrow?: string; title: string; children?: ReactNode }) {
  return (
    <section className="bg-soft pt-12 pb-14 md:pt-20 md:pb-20">
      <div className="wrap">
        {eyebrow && <p className="mb-4 font-serif text-xl italic text-accent">{eyebrow}</p>}
        <h1 className="max-w-[18ch]">{title}</h1>
        {children && <div className="lead mt-5">{children}</div>}
      </div>
    </section>
  );
}

export function FactsStrip() {
  const facts =
    siteMode === "prelaunch"
      ? ["Coming soon to Great Britain", `Planned membership price: ${PRICE}/month`, "No payment required today", "Benefits and promotions subject to confirmation"]
      : ["Available across Great Britain", `${PRICE}/month, VAT included`, "Cancel online, whenever you like", "One plan, every benefit included"];
  return (
    <section className="bg-plum text-cream" aria-label="Before you join">
      <ul className="wrap grid gap-x-7 gap-y-3 py-[22px] [grid-template-columns:repeat(auto-fit,minmax(min(100%,230px),1fr))]">
        {facts.map((f) => (
          <li key={f} className="flex items-center gap-2.5 text-[15px] font-medium">
            <Star className="size-3.5 flex-none fill-gold" />
            {f}
          </li>
        ))}
      </ul>
    </section>
  );
}

const PILLARS: { icon: LineIconName; title: string; body: string }[] = [
  { icon: "tag", title: "Everyday savings", body: "Discounts and member offers across the places you shop, eat and travel, designed to be used week in, week out." },
  { icon: "gift", title: "Gift cards & cashback", body: "We plan to offer gift cards and cashback so your membership keeps giving something back on your regular spending." },
  { icon: "star", title: "Extraordinary rewards", body: "Later on, we plan to introduce transparent prize draws for things like cars, homes and travel, always with a free way to enter." },
];

export function Pillars() {
  return (
    <div className="mt-9 grid gap-4 [grid-template-columns:repeat(auto-fit,minmax(min(100%,260px),1fr))]">
      {PILLARS.map((p) => (
        <article key={p.title} className="rounded-card border border-line bg-panel p-7">
          <div className="mb-[18px] grid size-[46px] place-items-center rounded-[14px] bg-soft text-accent">
            <Icon name={p.icon} />
          </div>
          <h3 className="mb-2">{p.title}</h3>
          <p className="text-muted">{p.body}</p>
        </article>
      ))}
    </div>
  );
}

export function CategoryGrid() {
  return (
    <>
      <ul className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
        {BENEFIT_CATEGORIES.map((c) => (
          <li key={c.name} className="flex items-center gap-3 rounded-[14px] bg-panel px-4 py-[18px] text-[15px] font-semibold text-ink">
            <span className="flex-none text-accent"><Icon name={c.icon} className="size-[22px]" /></span>
            {c.name}
          </li>
        ))}
      </ul>
      <p className="mt-5 text-sm text-muted">We’re still confirming partners and offers. We’ll only name brands and discounts once they’re agreed.</p>
    </>
  );
}

export function PriceCard() {
  const prelaunch = siteMode === "prelaunch";
  const items = ["One plan, with every benefit included", "No hidden fees", "Cancel online, whenever you like", prelaunch ? "Full membership terms published before launch" : "Clear terms, in plain English"];
  return (
    <div className="arc rounded-panel bg-plum p-[clamp(28px,4vw,44px)] text-cream">
      <span className="mb-[18px] inline-block rounded-full bg-cream/12 px-3.5 py-1.5 text-[13px] font-semibold text-peach">
        {prelaunch ? "Planned price" : "Membership"}
      </span>
      <div className="font-serif text-[clamp(54px,9vw,76px)] leading-none font-bold whitespace-nowrap">
        {PRICE}
        <span className="ml-1.5 font-sans text-lg font-medium">/month</span>
      </div>
      <p className="mt-2 mb-6 text-[15px] text-peach">VAT included.{prelaunch ? " Nothing to pay today." : ""}</p>
      <ul className="relative z-[1] grid gap-3">
        {items.map((i) => (
          <li key={i} className="flex items-start gap-3">
            <Star className="mt-[5px] size-3.5 flex-none fill-gold" />
            {i}
          </li>
        ))}
      </ul>
      <Link href={primaryCta.href} className="btn btn-light relative z-[1] mt-8 w-full">
        {primaryCta.label}
      </Link>
    </div>
  );
}

export const REWARD_TYPES = ["Cars", "Homes", "Travel", "Cash prizes", "Technology", "Experiences"];

export function RewardsPromise() {
  const items = [
    ["A free way to enter", "Every draw will have a genuine free entry route, open to members and non-members alike."],
    ["Clear rules", "Each draw will have its own published terms, closing date and winner selection process."],
    ["Prizes secured first", "We’ll only launch a draw once the prize is secured. Real winners only, never made-up ones."],
  ];
  return (
    <div className="mt-2 grid gap-3.5 [grid-template-columns:repeat(auto-fit,minmax(min(100%,250px),1fr))]">
      {items.map(([t, b]) => (
        <div key={t} className="border-l-2 border-gold py-1 pl-4 text-muted">
          <b className="mb-1 block text-ink">{t}</b>
          {b}
        </div>
      ))}
    </div>
  );
}

export function RewardChips() {
  return (
    <ul className="my-7 flex flex-wrap gap-2.5">
      {REWARD_TYPES.map((r) => (
        <li key={r} className="rounded-full border border-line bg-panel px-5 py-3 text-[15px] font-semibold">{r}</li>
      ))}
    </ul>
  );
}

export function Steps({ steps }: { steps: { title: string; body: string }[] }) {
  return (
    <ol className="mt-8 grid gap-4 [grid-template-columns:repeat(auto-fit,minmax(min(100%,250px),1fr))]">
      {steps.map((s, i) => (
        <li key={s.title} className="rounded-card border border-line bg-panel p-6">
          <span className="mb-3.5 grid size-[38px] place-items-center rounded-full bg-accent font-serif text-base font-bold text-button-ink">{i + 1}</span>
          <b className="mb-1.5 block text-[17px]">{s.title}</b>
          <p className="text-muted">{s.body}</p>
        </li>
      ))}
    </ol>
  );
}

export function FaqList({ faqs }: { faqs: Faq[] }) {
  return (
    <div className="max-w-[820px]">
      {faqs.map((f) => (
        <details key={f.q} className="group border-b border-line">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-[22px] text-[17px] font-semibold [&::-webkit-details-marker]:hidden">
            {f.q}
            <span aria-hidden="true" className="font-serif text-[28px] leading-none font-normal text-accent transition-transform group-open:rotate-45">+</span>
          </summary>
          <p className="max-w-[68ch] pb-[22px] text-muted">{f.a}</p>
        </details>
      ))}
    </div>
  );
}

export function CtaBand({ title = "Be the first to know.", body }: { title?: string; body?: string }) {
  return (
    <section className="band bg-plum text-cream">
      <div className="wrap arc grid gap-6 md:grid-cols-[1.4fr_1fr] md:items-center">
        <div>
          <h2 className="text-cream">{title}</h2>
          <p className="lead mt-4 text-[#EAD7DF]">
            {body ??
              (siteMode === "prelaunch"
                ? "Join the waiting list and we’ll let you know when treatwish. opens. No payment, no commitment."
                : "One simple membership. Everyday benefits and extraordinary rewards.")}
          </p>
        </div>
        <div className="md:justify-self-end">
          <Link href={primaryCta.href} className="btn btn-light w-full md:w-auto">{primaryCta.label}</Link>
        </div>
      </div>
    </section>
  );
}
