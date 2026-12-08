import Link from "next/link";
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

/** Real numbers only: entries taken so far against the fixed maximum. */
export function EntriesBar({ draw, sold }: { draw: Draw; sold: number }) {
  const pct = Math.min(100, (sold / draw.maxEntries) * 100);
  return (
    <div>
      <div className="h-2.5 overflow-hidden rounded-full bg-[#EADFE0]" role="progressbar" aria-valuemin={0} aria-valuemax={draw.maxEntries} aria-valuenow={sold} aria-label="Entries taken">
        <div className="h-full rounded-full bg-gradient-to-r from-plum to-[#8E2A86]" style={{ width: `${Math.max(pct, sold > 0 ? 1.5 : 0)}%` }} />
      </div>
      <p className="mt-2 text-[13px] text-muted">
        {sold === 0 ? `Maximum ${fmt(draw.maxEntries)} entries. Be one of the first in.` : `${fmt(sold)} of ${fmt(draw.maxEntries)} entries taken`}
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
        <EntriesBar draw={draw} sold={sold} />
        <Link href={`/rewards/${draw.slug}`} className="btn w-full">{state === "open" ? "Enter now" : "See draw"}</Link>
      </div>
    </article>
  );
}

export const DRAW_STEPS = [
  { title: "Pick your prize", body: "Every draw shows the real prize, how many entries it takes at most and when it closes." },
  { title: "Choose your tickets", body: "Answer one simple question and choose how many tickets. Same price for every ticket." },
  { title: "Get your numbers", body: "Pay securely and your ticket numbers appear straight away in your account." },
  { title: "Winner picked at random", body: "After the draw closes, the winner is picked at random from every entry and told directly." },
];

/** The free entry route. Must be as easy to find as the paid route (CAP Code / prize competition rules). */
export function FreeEntry({ draw }: { draw?: Draw }) {
  return (
    <article id="free-entry" className="rounded-panel border-2 border-gold bg-panel p-7">
      <p className="text-xs font-semibold tracking-[.18em] text-accent uppercase">Free entry route</p>
      <h3 className="mt-2 text-[24px]">Enter for free by post</h3>
      <p className="mt-3 text-muted">A postal entry has exactly the same chance of winning as a paid ticket. Send a letter or postcard to:</p>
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
        One entry per envelope, sent by first or second class post. It must arrive before the draw closes{draw ? ` (${closesOn(draw.closesAt)})` : ""}. Full details in the{" "}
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
          "Each draw has a limit per person, so no one can buy unlimited tickets.",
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
