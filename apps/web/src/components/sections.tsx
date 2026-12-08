import Link from "next/link";
import type { ReactNode } from "react";
import { BENEFIT_CATEGORIES, DEFAULT_PLAN, PLAN_LIST, formatGBP } from "@treatwish/core";
import { listDraws } from "@/content/draws";
import { flags, primaryCta, testMode } from "@/lib/config";
import type { Faq } from "@/content/faq";
import type { PhotoKey } from "@/content/photos";
import { PARTNER_BRANDS } from "@/content/brands";
import { existsSync } from "node:fs";
import { join } from "node:path";
import { Icon, Star } from "./icons";
import { Photo } from "./Photo";

export const PRICE = formatGBP(DEFAULT_PLAN.pricePence);

/** Honest caveat shown only while the site runs in test mode (before partners, payments and draws are approved). */
export function TestModeNote({ children }: { children: ReactNode }) {
  if (!testMode) return null;
  return <p className="mt-5 text-sm text-muted">{children}</p>;
}

export function PageHero({ eyebrow, title, children, photo }: { eyebrow?: string; title: string; children?: ReactNode; photo?: PhotoKey }) {
  return (
    <section className="bg-soft pt-12 pb-14 md:pt-20 md:pb-20">
      <div className={`wrap grid items-center gap-10 ${photo ? "lg:grid-cols-[1.1fr_1fr]" : ""}`}>
        <div>
          {eyebrow && <p className="mb-4 font-serif text-xl italic text-accent">{eyebrow}</p>}
          <h1 className="max-w-[18ch]">{title}</h1>
          {children && <div className="lead mt-5">{children}</div>}
        </div>
        {photo && (
          <div className="aspect-[4/3] overflow-hidden rounded-[28px] shadow-[0_30px_60px_-30px_rgba(58,8,55,.45)]">
            <Photo name={photo} priority />
          </div>
        )}
      </div>
    </section>
  );
}

export function FactsStrip() {
  const facts = ["Available across Great Britain", "Free account, memberships from " + PRICE, "No contract. Cancel online anytime", "Prices include VAT"];
  return (
    <section className="bg-plum text-cream" aria-label="Membership at a glance">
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

const PILLARS: { photo: PhotoKey; icon: "tag" | "gift" | "star"; title: string; body: string }[] = [
  { photo: "savings", icon: "tag", title: "Everyday savings", body: "Member discounts across the places you shop, eat and travel, made to be used week in, week out." },
  { photo: "giftcards", icon: "gift", title: "Gift cards & cashback", body: "Gift cards and cashback that give something back on the spending you already do." },
  { photo: "rewards", icon: "star", title: "Extraordinary rewards", body: "Prize draws for cars, homes and life-changing cash, always with a free way to enter." },
];

export function Pillars() {
  return (
    <div className="mt-9 grid gap-5 [grid-template-columns:repeat(auto-fit,minmax(min(100%,280px),1fr))]">
      {PILLARS.map((p) => (
        <article key={p.title} className="overflow-hidden rounded-[22px] border border-line bg-panel">
          <div className="aspect-[4/3]">
            <Photo name={p.photo} />
          </div>
          <div className="p-7">
            <div className="relative z-[1] -mt-14 mb-4 grid size-[52px] place-items-center rounded-[14px] border border-line bg-panel text-accent shadow-sm">
              <Icon name={p.icon} />
            </div>
            <h3 className="mb-2">{p.title}</h3>
            <p className="text-muted">{p.body}</p>
          </div>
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
      {!flags.showPartnerBrands && <TestModeNote>Partner brands and offers are shown once agreements are signed. We never list a brand we don’t work with.</TestModeNote>}
    </>
  );
}

export function PriceCard({ cta = true }: { cta?: boolean }) {
  return (
    <div className="arc rounded-panel bg-plum p-[clamp(28px,4vw,44px)] text-cream">
      <span className="mb-[18px] inline-block rounded-full bg-cream/12 px-3.5 py-1.5 text-[13px] font-semibold text-peach">treatwish. Memberships</span>
      <ul className="relative z-[1] grid gap-4">
        {PLAN_LIST.map((p) => (
          <li key={p.id} className="flex items-baseline justify-between gap-4 border-b border-cream/15 pb-4">
            <span>
              <b className="block font-serif text-2xl">{p.name}</b>
              <span className="text-sm text-peach">{p.tagline}</span>
            </span>
            <span className="font-serif text-3xl font-bold whitespace-nowrap">{formatGBP(p.pricePence)}<span className="font-sans text-sm font-medium">/mo</span></span>
          </li>
        ))}
      </ul>
      <p className="relative z-[1] mt-4 text-[15px] text-peach">Or join free: buy tickets and claim a free entry in every draw. VAT included, no contract.</p>
      {cta && (
        <div className="relative z-[1] mt-8 grid gap-3 sm:grid-cols-2">
          <Link href="/membership" className="btn btn-light w-full">Compare memberships</Link>
          <Link href={primaryCta.href} className="btn w-full border border-cream/40 bg-transparent text-cream">Join free</Link>
        </div>
      )}
    </div>
  );
}

const PRIZES: { photo: PhotoKey; label: string }[] = [
  { photo: "prizeCar", label: "Cars" },
  { photo: "prizeHome", label: "Homes" },
  { photo: "prizeCash", label: "Cash" },
];

export function PrizeGallery() {
  return (
    <figure className="my-8">
    <ul className="grid grid-cols-3 gap-2.5 md:gap-4">
      {PRIZES.map((p) => (
        <li key={p.label} className="relative aspect-[3/4] overflow-hidden rounded-[20px]">
          <Photo name={p.photo} />
          <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[rgba(43,13,40,.75)] to-transparent px-3 pt-10 pb-3 font-serif text-lg font-semibold text-cream md:px-5 md:pb-5 md:text-3xl">
            {p.label}
          </span>
        </li>
      ))}
    </ul>
    {/* Required: these are not actual prizes (CAP Code). Each open draw must show its real prize. */}
    <figcaption className="mt-3 text-[13px] text-muted">Images are for illustration only. Each draw shows its actual prize in its own terms.</figcaption>
    </figure>
  );
}

export function DrawsStatus() {
  const draws = listDraws();
  const open = draws.length;
  if (open > 0) {
    return (
      <Link href="/rewards#draws" className="btn">
        {open} {open === 1 ? "draw" : "draws"} open now · tickets from {formatGBP(Math.min(...draws.map((d) => d.ticketPricePence)))}
      </Link>
    );
  }
  return (
    <p className="inline-flex items-center gap-2 rounded-full border border-line bg-panel px-4 py-2 text-sm font-semibold text-ink">
      <Star className="size-3.5 fill-gold" /> No draws are open right now. Members hear first when one opens.
    </p>
  );
}

export function RewardsPromise() {
  const items = [
    ["A free way to enter", "Every draw has a genuine free entry route, open to members and non-members alike."],
    ["Clear rules", "Each draw has its own published terms, closing date and winner selection process."],
    ["Prizes secured first", "A draw only opens once the prize is secured. Real winners only, never made-up ones."],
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

export const JOIN_STEPS = [
  { title: "Join free", body: `Create your free account in a minute, then choose a membership from ${PRICE} a month, VAT included.` },
  { title: "Get the app", body: "Sign in to the treatwish. app with the same account to find your benefits and member card." },
  { title: "Enjoy, every month", body: "Use your benefits as often as you like. Cancel online whenever you want." },
];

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

export function CtaBand({ title = "A little more from everyday life.", body }: { title?: string; body?: string }) {
  return (
    <section className="band bg-plum text-cream">
      <div className="wrap arc grid gap-6 md:grid-cols-[1.4fr_1fr] md:items-center">
        <div>
          <h2 className="text-cream">{title}</h2>
          <p className="lead mt-4 text-[#EAD7DF]">{body ?? `Join free today. Memberships from ${PRICE} a month for everyday benefits, with tickets in the draws on Plus and Premium.`}</p>
        </div>
        <div className="md:justify-self-end">
          <Link href={primaryCta.href} className="btn btn-light w-full md:w-auto">{primaryCta.label}</Link>
        </div>
      </div>
    </section>
  );
}

const BRANDS_DIR = join(process.cwd(), "public", "brands");
/** Official logo file for a brand if present (svg or png), else null. */
function brandLogo(slug: string): string | null {
  for (const ext of ["svg", "png"]) if (existsSync(join(BRANDS_DIR, `${slug}.${ext}`))) return `/brands/${slug}.${ext}`;
  return null;
}

/** Retailer names from the benefits supplier. Logos where a file exists in public/brands, names otherwise. Hidden until the supplier contract is signed. */
export function BrandWall() {
  if (!flags.showPartnerBrands) return null;
  return (
    <section className="band" aria-labelledby="brands-title">
      <div className="wrap">
        <h2 id="brands-title">Cashback and gift cards with brands you already love.</h2>
        <p className="lead mt-3.5">From the weekly shop to a new pair of trainers, earn back on everyday spending.</p>
        <ul className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
          {PARTNER_BRANDS.map((b) => {
            const logo = brandLogo(b.slug);
            return (
              <li key={b.name} className="grid min-h-[132px] content-center justify-items-center gap-1 rounded-[16px] border border-line bg-white px-5 py-5 text-center">
                {logo ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={logo} alt={b.name} loading="lazy" className="size-[72px] object-contain" />
                ) : (
                  <span className="text-[19px] leading-tight font-bold tracking-tight text-charcoal">{b.name}</span>
                )}
                <span className="text-[12px] text-[#5E5559]">{b.category}</span>
              </li>
            );
          })}
        </ul>
        <p className="mt-5 text-[15px] font-semibold text-ink">And thousands more across supermarkets, fashion, dining, travel and entertainment.</p>
        <p className="mt-3 text-[13px] text-muted">
          Brands and rewards available can change. Brand names and logos are trademarks of their owners and their inclusion doesn’t mean they endorse treatwish.
        </p>
      </div>
    </section>
  );
}
