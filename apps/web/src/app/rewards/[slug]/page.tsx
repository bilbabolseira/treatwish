import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { drawState, formatGBP, splitVat, ticketsAvailableTo } from "@treatwish/core";
import { findDraw } from "@/content/draws";
import type { PhotoKey } from "@/content/photos";
import { currentMember } from "@/lib/server/auth";
import { getStore } from "@/lib/server/store";
import { Photo } from "@/components/Photo";
import { Star } from "@/components/icons";
import { closesOn, EntriesCounter, ExampleBadge, FreeEntry, PlayWell } from "@/components/draws";
import { ensurePlanEntries, holdings } from "@/lib/server/entries";
import { Countdown, FreeEntryForm, TicketForm } from "@/components/TicketForm";

export const dynamic = "force-dynamic";

type Params = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const d = findDraw((await params).slug);
  return d ? { title: d.title, description: `${d.summary} Tickets ${formatGBP(d.ticketPricePence)} each, VAT included. Free postal entry available.` } : {};
}

function PrizeDetails({ items, className }: { items: string[]; className: string }) {
  return (
    <ul className={`gap-2.5 rounded-card bg-panel p-6 ${className}`} aria-label="The prize">
      {items.map((x) => (
        <li key={x} className="flex gap-3"><Star className="mt-1.5 size-3.5 flex-none fill-gold" />{x}</li>
      ))}
    </ul>
  );
}

const fmt = (n: number) => n.toLocaleString("en-GB");
/** Whole-pound amounts without pence: £40,000 rather than £40,000.00. */
const pounds = (p: number) => (p % 100 === 0 ? `£${fmt(p / 100)}` : formatGBP(p));

export default async function DrawPage({ params, searchParams }: Params & { searchParams: Promise<{ declined?: string }> }) {
  const d = findDraw((await params).slug);
  if (!d) notFound();
  const { declined } = await searchParams;
  const store = getStore();
  const m = await currentMember();
  if (m) await ensurePlanEntries(m);
  const sold = await store.countEntries(d.slug);
  const held = m ? await holdings(m.id, d.slug) : { total: 0, paid: 0, free: 0, plan: 0 };
  const state = drawState(d, sold);
  const vat = splitVat(d.ticketPricePence);

  const facts: [string, string][] = [
    ["Ticket price", `${formatGBP(d.ticketPricePence)} (${formatGBP(vat.net)} + ${formatGBP(vat.vat)} VAT)`],
    ["Entries so far", `${fmt(sold)}${d.maxEntries !== undefined ? ` of ${fmt(d.maxEntries)}` : " (no cap)"}`],
    ["Tickets per person", `Up to ${d.maxPerPerson}, plus 1 free entry`],
    ["Entries close", closesOn(d.closesAt)],
    ["Winner drawn", closesOn(d.drawAt)],
    ["How", "At random from all entries, paid and free"],
  ];
  if (d.cashAlternativePence) facts.splice(1, 0, ["Cash alternative", pounds(d.cashAlternativePence)]);

  return (
    <>
      <section className="bg-soft pt-8 pb-14 md:pt-12 md:pb-20">
        <div className="wrap">
          <nav aria-label="Breadcrumb" className="mb-5 text-sm"><Link href="/rewards">Rewards</Link> <span className="text-muted">/ {d.title}</span></nav>
          <div className="grid items-start gap-8 lg:grid-cols-[1.05fr_1fr] lg:gap-12">
            <div className="grid gap-4 lg:sticky lg:top-24">
              <figure>
                <div className="relative aspect-[4/3] overflow-hidden rounded-[28px] shadow-[0_30px_60px_-30px_rgba(58,8,55,.45)]">
                  <Photo name={d.photo as PhotoKey} priority />
                  {d.example && <span className="absolute top-4 left-4"><ExampleBadge /></span>}
                </div>
                {d.example && <figcaption className="mt-2 text-[13px] text-muted">Example draw to test the site. Image for illustration only.</figcaption>}
              </figure>
              <PrizeDetails items={d.details} className="hidden lg:grid" />
            </div>

            <div className="grid gap-6">
              <div>
                <h1 className="text-[clamp(34px,5.5vw,52px)]">{d.title}</h1>
                <p className="lead mt-3">{d.summary}</p>
              </div>

              {state === "open" ? (
                <>
                  <div className="grid gap-2">
                    <p className="text-sm font-semibold">Entries close in</p>
                    <Countdown closesAt={d.closesAt} />
                    <p className="text-[13px] text-muted">Winner drawn {closesOn(d.drawAt)}, UK time. Entries close an hour before.</p>
                  </div>
                  <EntriesCounter draw={d} sold={sold} />
                  {held.total > 0 && (
                    <p className="rounded-[14px] bg-panel px-4 py-3 text-sm">
                      You’re in this draw with <b>{held.total}</b> {held.total === 1 ? "entry" : "entries"}
                      {held.plan > 0 ? ` (${held.plan} included in your membership)` : ""}. <Link href="/account#tickets">See your numbers</Link>
                    </p>
                  )}
                  {declined && (
                    <p role="alert" className="rounded-[14px] border border-error bg-panel px-4 py-3 text-sm">
                      <b className="text-error">Your payment didn’t go through.</b> No money was taken and no tickets were added. Please try again.
                    </p>
                  )}
                  <div className="rounded-panel bg-panel p-[clamp(20px,4vw,32px)] shadow-[0_30px_60px_-30px_rgba(58,8,55,.35)]">
                    <TicketForm
                      slug={d.slug}
                      pricePence={d.ticketPricePence}
                      entriesSoFar={sold}
                      maxPerPerson={d.maxPerPerson}
                      available={ticketsAvailableTo(d, sold, held.paid)}
                      holds={held.paid}
                      shortcuts={d.shortcuts}
                      question={{ question: d.question.question, options: d.question.options }}
                      signedIn={!!m}
                    />
                  </div>
                  <p className="text-center text-sm">
                    Prefer not to pay? <a href="#free-entry" className="font-semibold">Claim your free entry</a>
                  </p>
                </>
              ) : (
                <p className="rounded-[18px] border border-line bg-panel px-5 py-4 font-semibold">
                  {state === "upcoming" ? `Opens ${closesOn(d.opensAt)}.` : state === "sold_out" ? "All entries have been taken. The winner will be announced here." : "This draw has closed. The winner will be announced here."}
                </p>
              )}
              <PrizeDetails items={d.details} className="grid lg:hidden" />
            </div>
          </div>
        </div>
      </section>

      <section className="band">
        <div className="wrap grid gap-6 lg:grid-cols-2">
          <article className="rounded-panel border border-line bg-panel p-7">
            <p className="text-xs font-semibold tracking-[.18em] text-accent uppercase">Key facts</p>
            <h2 className="mt-2 text-[28px]">Everything you need to know</h2>
            <dl className="mt-5 grid gap-y-3 text-[15px] sm:grid-cols-[auto_1fr] sm:gap-x-6">
              {facts.map(([k, v]) => (
                <div key={k} className="contents">
                  <dt className="text-muted">{k}</dt>
                  <dd className="mb-2 font-semibold sm:mb-0">{v}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-5 text-sm text-muted">
              Every entry is checked against the question and recorded with its own ticket number. Read the full <Link href="/legal/draw-terms">draw terms</Link>.
            </p>
          </article>
          <FreeEntry draw={d}>
            {state === "open" && (
              <FreeEntryForm slug={d.slug} question={{ question: d.question.question, options: d.question.options }} claimed={held.free > 0} signedIn={!!m} />
            )}
          </FreeEntry>
        </div>
        <div className="wrap mt-6"><PlayWell /></div>
      </section>
    </>
  );
}
