import Link from "next/link";
import type { ReactNode } from "react";
import { drawState, formatGBP, type Draw, type DrawState } from "@treatwish/core";
import { company } from "@/lib/brand";
import type { PhotoKey } from "@/content/photos";
import { Star } from "./icons";
import { Photo } from "./Photo";
import { Countdown } from "./TicketForm";

const fmt = (n: number) => n.toLocaleString("en-GB");
export const closesOn = (iso: string) =>
  new Intl.DateTimeFormat("en-GB", { weekday: "long", day: "numeric", month: "long", year: "numeric", hour: "numeric", minute: "2-digit", timeZone: "Europe/London" }).format(new Date(iso));

export function ExampleBadge() {
  return <span className="rounded-full bg-gold px-3 py-1 text-xs font-bold tracking-wide text-charcoal uppercase">Example draw · test mode</span>;
}

/** Live, real entry count. With no cap, the chance depends on how many entries there are when sales close. */
export function EntriesCounter({ draw, sold }: { draw: Draw; sold: number }) {
  return (
    <div className="flex items-center gap-3 rounded-[14px] bg-panel/70 px-4 py-3">
      <span className="relative flex size-2.5 flex-none" aria-hidden="true">
        <span className="absolute inline-flex size-full animate-ping rounded-full bg-[#2f9e57] opacity-60" />
        <span className="relative inline-flex size-2.5 rounded-full bg-[#2f9e57]" />
      </span>
      <p className="text-[13px] leading-snug">
        <b className="text-[15px]" data-entries>{fmt(sold)}</b> {sold === 1 ? "entry" : "entries"} so far
        {draw.maxEntries !== undefined ? ` of ${fmt(draw.maxEntries)}` : ""}.{" "}
        <span className="text-muted">Your chance depends on the total number of entries when sales close.</span>
      </p>
    </div>
  );
}

const STATE_LABEL: Record<DrawState, string> = { upcoming: "Opening soon", open: "Open now", sold_out: "All entries taken", closed: "Closed" };

export function DrawCard({ draw, sold }: { draw: Draw; sold: number }) {
  const state = drawState(draw, sold);
  return (
    <article className="group grid overflow-hidden rounded-panel border border-line bg-panel shadow-[0_24px_50px_-34px_rgba(58,8,55,.45)]">
      <Link href={`/rewards/${draw.slug}`} className="relative block aspect-[4/3] overflow-hidden" tabIndex={-1} aria-hidden="true">
        <Photo name={draw.photo as PhotoKey} className="transition-transform duration-500 group-hover:scale-[1.03]" />
        <span className="absolute top-3 left-3 flex flex-wrap gap-2">
          {draw.example && <ExampleBadge />}
          <span className="rounded-full bg-cream/95 px-3 py-1 text-xs font-bold text-accent">{STATE_LABEL[state]}</span>
        </span>
      </Link>
      <div className="grid content-start gap-4 p-6">
        <div>
          <h3 className="text-[24px]"><Link href={`/rewards/${draw.slug}`} className="no-underline">{draw.title}</Link></h3>
          <p className="mt-1.5 text-muted">{draw.summary}</p>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
          <span className="font-semibold">
            <span className="font-serif text-2xl text-accent">{formatGBP(draw.ticketPricePence)}</span> per ticket, VAT incl.
          </span>
          {state === "open" && (
            <span className="rounded-full bg-soft px-3 py-1 font-semibold">
              Closes in <Countdown closesAt={draw.closesAt} compact />
            </span>
          )}
        </div>
        <EntriesCounter draw={draw} sold={sold} />
        <Link href={`/rewards/${draw.slug}`} className="btn w-full">{state === "open" ? "Enter now" : "See draw"}</Link>
      </div>
    </article>
  );
}

export const DRAW_STEPS = [
  { title: "Pick your prize", body: "Every draw shows the real prize, the live number of entries and the exact time it’s drawn." },
  { title: "Choose your tickets", body: "Answer one simple question and choose how many tickets, or claim your free entry." },
  { title: "Get your numbers", body: "Pay securely and your ticket numbers appear straight away in your account." },
  { title: "Winner picked at random", body: "Entries close an hour before the draw. Then the winner is picked at random from every entry and told directly." },
];

/** The free entry route. Must be as easy to find as the paid route (CAP Code / prize competition rules). */
export function FreeEntry({ draw, children }: { draw?: Draw; children?: ReactNode }) {
  return (
    <article id="free-entry" className="rounded-panel border-2 border-gold bg-panel p-7">
      <p className="text-xs font-semibold tracking-[.18em] text-accent uppercase">Free entry route</p>
      <h3 className="mt-2 text-[24px]">Enter for free</h3>
      <p className="mt-3 text-muted">
        A free entry has exactly the same chance of winning as a paid ticket. One per person per draw: claim it online with your free account{children ? " below" : ""}, or by post.
      </p>
      {children}
      <p className="mt-5 font-semibold">By post, send a letter or postcard to:</p>
      <address className="mt-4 rounded-[14px] bg-soft px-5 py-4 font-semibold not-italic">
        {company.legalName} (Free entry)
        {company.address.map((l) => <span key={l} className="block font-medium">{l}</span>)}
      </address>
      <p className="mt-4 font-semibold">Include:</p>
      <ul className="mt-2 grid gap-1.5 pl-5 text-muted [list-style:disc]">
        <li>Your full name, postal address, email and date of birth</li>
        <li>The draw name{draw ? <>: <b className="text-ink">{draw.title}</b></> : ""}</li>
        <li>Your answer to the draw’s question</li>
      </ul>
      <p className="mt-4 text-sm text-muted">
        One entry per envelope, sent by first or second class post. It must arrive before entries close{draw ? ` (${closesOn(draw.closesAt)})` : ""}. Full details in the{" "}
        <Link href="/legal/draw-terms#free-entry">draw terms</Link>.
      </p>
    </article>
  );
}

export function PlayWell() {
  return (
    <article className="rounded-panel bg-soft p-7">
      <p className="text-xs font-semibold tracking-[.18em] text-accent uppercase">Enter for fun</p>
      <h3 className="mt-2 text-[24px]">Keep it a treat</h3>
      <ul className="mt-4 grid gap-3 text-muted">
        {[
          "Decide what you’re happy to spend before you enter, and stick to it.",
          "Each draw has a limit on tickets per person.",
          "Only spend money you can afford to lose. Never borrow to enter.",
        ].map((t) => (
          <li key={t} className="flex gap-3"><Star className="mt-1.5 size-3.5 flex-none fill-gold" />{t}</li>
        ))}
      </ul>
      <p className="mt-5 text-sm text-muted">
        Worried about how much you spend? Free, confidential help is available from the National Gambling Helpline on{" "}
        <a href="tel:08088020133" className="font-semibold">0808 8020 133</a> or at <a href="https://www.begambleaware.org" rel="noopener">BeGambleAware.org</a>.
      </p>
    </article>
  );
}
