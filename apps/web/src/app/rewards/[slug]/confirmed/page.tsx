import type { Metadata } from "next";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { formatGBP } from "@treatwish/core";
import { findDraw } from "@/content/draws";
import { currentMember } from "@/lib/server/auth";
import { getStore } from "@/lib/server/store";
import { Star } from "@/components/icons";
import { closesOn } from "@/components/draws";
import { ticketRanges } from "@/lib/tickets";

export const metadata: Metadata = { title: "You’re in the draw", robots: { index: false } };
export const dynamic = "force-dynamic";

export default async function Confirmed({ params, searchParams }: { params: Promise<{ slug: string }>; searchParams: Promise<{ order?: string }> }) {
  const { slug } = await params;
  const { order: orderId } = await searchParams;
  const m = await currentMember();
  if (!m) redirect(`/login?next=/rewards/${slug}`);
  const d = findDraw(slug);
  const store = getStore();
  const order = orderId ? await store.getOrder(orderId) : null;
  if (!d || !order || order.memberId !== m.id || order.drawSlug !== slug) notFound();
  const entries = await store.listEntries({ orderId: order.id });
  const total = (await store.listEntries({ memberId: m.id, drawSlug: slug })).length;

  return (
    <section className="band bg-soft">
      <div className="wrap grid max-w-[640px] gap-6 text-center">
        <Star className="mx-auto size-12 fill-gold" />
        {order.status === "paid" ? (
          <>
            <h1 className="text-[clamp(34px,5.5vw,48px)]">You’re in the draw, {m.firstName}!</h1>
            <p className="lead mx-auto">
              {entries.length} {entries.length === 1 ? "ticket" : "tickets"} for <b className="text-ink">{d.title}</b>. {formatGBP(order.amountPence)} paid, VAT included.
            </p>
            <div className="rounded-panel bg-panel p-7">
              <p className="text-sm font-semibold text-muted">Your ticket numbers</p>
              <p className="mt-2 font-serif text-[28px] font-bold text-accent" data-ticket-numbers>{ticketRanges(entries.map((e) => e.ticketNumber))}</p>
              <p className="mt-3 text-sm text-muted">
                You now hold {total} {total === 1 ? "entry" : "entries"} in this draw. It closes {closesOn(d.closesAt)}, and we’ll contact the winner directly.
              </p>
            </div>
          </>
        ) : (
          <>
            <h1 className="text-[clamp(34px,5.5vw,48px)]">{order.status === "failed" ? "Payment didn’t go through" : "Confirming your payment…"}</h1>
            <p className="lead mx-auto">{order.status === "failed" ? "No money was taken and no tickets were added." : "This usually takes a few seconds. Refresh the page to check."}</p>
          </>
        )}
        <div className="flex flex-wrap justify-center gap-3">
          <Link href="/account#tickets" className="btn">See my tickets</Link>
          <Link href="/rewards" className="btn btn-ghost">More prizes</Link>
        </div>
      </div>
    </section>
  );
}
