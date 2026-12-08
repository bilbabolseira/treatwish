import type { Metadata } from "next";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { formatGBP, hasAccess, PLANS } from "@treatwish/core";
import { includedValue } from "@/components/plans";
import { findDraw } from "@/content/draws";
import { currentMember } from "@/lib/server/auth";
import { getStore } from "@/lib/server/store";
import { Star } from "@/components/icons";
import { closesOn } from "@/components/draws";
import { ticketRanges } from "@/lib/tickets";

export const metadata: Metadata = { title: "You’re in the draw", robots: { index: false } };
export const dynamic = "force-dynamic";

export default async function Confirmed({ params, searchParams }: { params: Promise<{ slug: string }>; searchParams: Promise<{ order?: string; free?: string }> }) {
  const { slug } = await params;
  const { order: orderId, free } = await searchParams;
  const m = await currentMember();
  if (!m) redirect(`/login?next=/rewards/${slug}`);
  const d = findDraw(slug);
  const store = getStore();
  const order = orderId ? await store.getOrder(orderId) : null;
  if (!d || (!free && (!order || order.memberId !== m.id || order.drawSlug !== slug))) notFound();
  const mine = await store.listEntries({ memberId: m.id, drawSlug: slug });
  const entries = order ? mine.filter((e) => e.orderId === order.id) : mine.filter((e) => e.source === "free");
  if (!order && entries.length === 0) notFound();
  const status = order?.status ?? "paid";
  const total = mine.length;
  const upsell = !hasAccess(m.membership);
  const plus = PLANS.plus;

  return (
    <section className="band bg-soft">
      <div className="wrap grid max-w-[640px] gap-6 text-center">
        <Star className="mx-auto size-12 fill-gold" />
        {status === "paid" ? (
          <>
            <h1 className="text-[clamp(34px,5.5vw,48px)]">You’re in the draw, {m.firstName}!</h1>
            <p className="lead mx-auto">
              {order ? (
                <>{entries.length} {entries.length === 1 ? "ticket" : "tickets"} for <b className="text-ink">{d.title}</b>. {formatGBP(order.amountPence)} paid, VAT included.</>
              ) : (
                <>Your free entry for <b className="text-ink">{d.title}</b> is in, with the same chance as any paid ticket.</>
              )}
            </p>
            <div className="rounded-panel bg-panel p-7">
              <p className="text-sm font-semibold text-muted">Your ticket numbers</p>
              <p className="mt-2 font-serif text-[28px] font-bold text-accent" data-ticket-numbers>{ticketRanges(entries.map((e) => e.ticketNumber))}</p>
              <p className="mt-3 text-sm text-muted">
                You now hold {total} {total === 1 ? "entry" : "entries"} in this draw. The winner is drawn {closesOn(d.drawAt)}, and we’ll contact them directly.
              </p>
            </div>
          </>
        ) : (
          <>
            <h1 className="text-[clamp(34px,5.5vw,48px)]">{status === "failed" ? "Payment didn’t go through" : "Confirming your payment…"}</h1>
            <p className="lead mx-auto">{status === "failed" ? "No money was taken and no tickets were added." : "This usually takes a few seconds. Refresh the page to check."}</p>
          </>
        )}
        {status === "paid" && upsell && (
          <div className="arc rounded-panel bg-plum p-7 text-left text-cream" data-upsell>
            <p className="text-xs font-semibold tracking-[.18em] text-peach uppercase">Make every week count</p>
            <h2 className="mt-2 text-[28px] text-cream">Get tickets added for you with {plus.name}.</h2>
            <p className="relative z-[1] mt-3 text-[#EAD7DF]">
              For {formatGBP(plus.pricePence)} a month you get every member discount and cashback, plus a ticket in every £1,000 weekly draw
              (worth {formatGBP(includedValue(plus))} a month). Premium adds 3 weekly tickets and 2 big-draw tickets every month.
            </p>
            <div className="relative z-[1] mt-6 flex flex-wrap gap-3">
              <Link href={`/join/checkout?plan=${plus.id}`} className="btn btn-light">Choose {plus.name}</Link>
              <Link href="/join/plans" className="btn border border-cream/40 bg-transparent text-cream">Compare memberships</Link>
            </div>
          </div>
        )}
        <div className="flex flex-wrap justify-center gap-3">
          <Link href="/account#tickets" className="btn">See my tickets</Link>
          <Link href="/rewards" className="btn btn-ghost">More prizes</Link>
        </div>
      </div>
    </section>
  );
}
