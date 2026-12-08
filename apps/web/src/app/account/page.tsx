import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { formatGBP, hasAccess, planFor, type MembershipStatus } from "@treatwish/core";
import { PlanCards, PlansSmallPrint } from "@/components/plans";
import { ensurePlanEntries } from "@/lib/server/entries";
import { cancelMembership, logOut, sandboxRenew } from "@/lib/server/actions";
import { currentMember } from "@/lib/server/auth";
import { getStore } from "@/lib/server/store";
import { testMode } from "@/lib/config";
import { findDraw } from "@/content/draws";
import { ticketRanges } from "@/lib/tickets";

export const metadata: Metadata = { title: "My account", robots: { index: false } };

const date = (iso: string | null) =>
  iso ? new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "Europe/London" }).format(new Date(iso)) : "–";

const STATUS: Record<MembershipStatus, { label: string; tone: string }> = {
  none: { label: "Free account", tone: "bg-soft text-ink" },
  pending: { label: "Free account", tone: "bg-soft text-ink" },
  active: { label: "Active", tone: "bg-[#E4F1E6] text-[#1F5A2A]" },
  past_due: { label: "Payment failed", tone: "bg-[#FBE3E7] text-[#8A1230]" },
  cancelled: { label: "Cancelled", tone: "bg-soft text-ink" },
};

function sourceNote(list: { source: string }[]) {
  const n = (s: string) => list.filter((e) => e.source === s).length;
  const parts = [[n("paid"), "bought"], [n("free") + n("postal"), "free"], [n("plan"), "from your membership"]].filter(([c]) => c) as [number, string][];
  return parts.length > 1 || parts[0]?.[1] !== "bought" ? ` (${parts.map(([c, l]) => `${c} ${l}`).join(", ")})` : "";
}

export default async function Account({ searchParams }: { searchParams: Promise<{ cancelled?: string; confirm?: string }> }) {
  const m = await currentMember();
  if (!m) redirect("/login?next=/account");
  const { cancelled, confirm } = await searchParams;
  const ms = m.membership;
  await ensurePlanEntries(m);
  const plan = planFor(m.membership.planId);
  const invoices = await getStore().listInvoices(m.id);
  const entries = await getStore().listEntries({ memberId: m.id });
  const bySlug = new Map<string, typeof entries>();
  for (const e of entries) bySlug.set(e.drawSlug, [...(bySlug.get(e.drawSlug) ?? []), e]);
  const byDraw = [...bySlug].map(([slug, list]) => ({ slug, draw: findDraw(slug), list }));
  const access = hasAccess(ms);
  const ending = ms.cancelAtPeriodEnd || ms.status === "cancelled";
  const s = STATUS[ms.status];

  return (
    <section className="band bg-soft">
      <div className="wrap grid gap-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="font-serif text-xl italic text-accent">My account</p>
            <h1 className="text-[clamp(34px,5.5vw,48px)]">Hello, {m.firstName}.</h1>
          </div>
          <form action={logOut}><button className="btn btn-ghost min-h-11 px-5 text-sm">Log out</button></form>
        </div>

        {cancelled && (
          <p role="status" className="rounded-[14px] border border-line bg-panel px-4 py-3 text-sm">
            Your membership is cancelled. No more payments will be taken, and your benefits continue until {date(ms.currentPeriodEnd)}.
          </p>
        )}

        <div className="grid gap-6 lg:grid-cols-[1.3fr_1fr]">
          <article className="rounded-panel bg-panel p-7">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="text-2xl">Membership</h2>
              <span className={`rounded-full px-3 py-1 text-sm font-semibold ${s.tone}`}>{ms.cancelAtPeriodEnd && ms.status === "active" ? "Ends soon" : s.label}</span>
            </div>
            <dl className="mt-5 grid grid-cols-[auto_1fr] gap-x-6 gap-y-3 text-[15px]">
              <dt className="text-muted">Plan</dt><dd className="font-semibold">{access || ms.status === "past_due" ? `${plan.name} membership` : "Free account"}</dd>
              {(access || ms.status === "past_due") && <><dt className="text-muted">Price</dt><dd className="font-semibold">{formatGBP(plan.pricePence)} a month, VAT included</dd></>}
              {access && <><dt className="text-muted">{ending ? "Benefits until" : "Next payment"}</dt><dd className="font-semibold">{date(ms.currentPeriodEnd)}</dd></>}
              <dt className="text-muted">Email</dt><dd className="font-semibold break-all">{m.email}</dd>
            </dl>

            {ms.status === "past_due" && (
              <div className="mt-6 rounded-[14px] border border-error px-4 py-3 text-sm">
                <p className="font-semibold text-error">We couldn’t take your last payment.</p>
                <p className="mt-1 text-muted">Please update your card to keep your benefits.</p>
                <Link href={`/join/checkout?plan=${plan.id}`} className="btn mt-4 min-h-11 px-5 text-sm">Update card and pay</Link>
              </div>
            )}
            {!access && ms.status !== "past_due" && (
              <p className="mt-6 text-[15px] text-muted">
                Your free account lets you buy tickets and claim a free entry in every draw. <a href="#plans" className="font-semibold">See memberships</a> for discounts and tickets added for you every week.
              </p>
            )}

            {access && !ending && (
              <div className="mt-8 border-t border-line pt-6">
                {confirm ? (
                  <div className="grid gap-3">
                    <p className="font-semibold">Cancel your membership?</p>
                    <p className="text-sm text-muted">No more payments will be taken. You keep your benefits until {date(ms.currentPeriodEnd)}.</p>
                    <div className="flex flex-wrap gap-3">
                      <form action={cancelMembership}><button className="btn min-h-11 px-5 text-sm">Yes, cancel membership</button></form>
                      <Link href="/account" className="btn btn-ghost min-h-11 px-5 text-sm">Keep my membership</Link>
                    </div>
                  </div>
                ) : (
                  <Link href="/account?confirm=1" className="font-semibold">Cancel membership</Link>
                )}
              </div>
            )}
          </article>

          <article className="rounded-panel bg-panel p-7">
            <h2 className="text-2xl">Use your benefits</h2>
            <p className="mt-3 text-muted">Your member card and offers live in the treatwish. app. Sign in with {m.email}.</p>
            <Link href="/app" className="btn btn-ghost mt-5 min-h-11 px-5 text-sm">Get the app</Link>
          </article>
        </div>

        {!access && ms.status !== "past_due" && (
          <article id="plans" className="rounded-panel bg-panel p-7">
            <h2 className="text-2xl">{ms.status === "cancelled" ? "Rejoin the club" : "Upgrade to a membership"}</h2>
            <p className="mt-2 text-muted">Everyday discounts and cashback, and with Plus or Premium, tickets added to the draws for you automatically.</p>
            <div className="mt-8"><PlanCards href={(p) => `/join/checkout?plan=${p.id}`} /></div>
            <PlansSmallPrint />
          </article>
        )}

        <article id="tickets" className="rounded-panel bg-panel p-7">
          <h2 className="text-2xl">My tickets</h2>
          {byDraw.length === 0 ? (
            <p className="mt-3 text-muted">No draw entries yet. <Link href="/rewards">See the prizes</Link></p>
          ) : (
            <ul className="mt-4 grid gap-3">
              {byDraw.map(({ slug, draw, list }) => (
                <li key={slug} className="flex flex-wrap items-center justify-between gap-3 rounded-[14px] bg-soft px-5 py-4">
                  <div>
                    <Link href={`/rewards/${slug}`} className="font-semibold">{draw?.title ?? slug}</Link>
                    <p className="text-sm text-muted">
                      {list.length} {list.length === 1 ? "entry" : "entries"}
                      {sourceNote(list)}
                      {draw ? ` · drawn ${date(draw.drawAt)}` : ""}
                    </p>
                  </div>
                  <p className="font-serif text-lg font-bold text-accent">{ticketRanges(list.map((e) => e.ticketNumber))}</p>
                </li>
              ))}
            </ul>
          )}
        </article>

        <article className="rounded-panel bg-panel p-7">
          <h2 className="text-2xl">Payments</h2>
          {invoices.length === 0 ? (
            <p className="mt-3 text-muted">No payments yet.</p>
          ) : (
            <div className="mt-4 overflow-x-auto">
              <table className="w-full text-left text-[15px]">
                <thead className="text-sm text-muted"><tr><th className="py-2 pr-4 font-medium">Date</th><th className="py-2 pr-4 font-medium">Description</th><th className="py-2 pr-4 text-right font-medium">Amount</th><th className="py-2 font-medium">Status</th></tr></thead>
                <tbody>
                  {invoices.map((i) => (
                    <tr key={i.reference} className="border-t border-line">
                      <td className="py-3 pr-4 whitespace-nowrap">{date(i.date)}</td>
                      <td className="py-3 pr-4">{i.description}</td>
                      <td className="py-3 pr-4 text-right whitespace-nowrap">{formatGBP(i.amountPence)}</td>
                      <td className={`py-3 font-semibold ${i.status === "paid" ? "text-[#1F5A2A]" : "text-error"}`}>{i.status === "paid" ? "Paid" : "Failed"}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </article>

        {testMode && ms.providerSubscriptionId && (
          <article className="rounded-panel border-2 border-dashed border-gold bg-panel p-7">
            <h2 className="text-xl">Test tools</h2>
            <p className="mt-2 text-sm text-muted">Only in test mode. Simulates the next monthly renewal now, as the payment provider would.</p>
            <div className="mt-4 flex flex-wrap gap-3">
              <form action={sandboxRenew}><input type="hidden" name="outcome" value="succeed" /><button className="btn btn-ghost min-h-11 px-5 text-sm">Renewal succeeds</button></form>
              <form action={sandboxRenew}><input type="hidden" name="outcome" value="decline" /><button className="btn btn-ghost min-h-11 px-5 text-sm">Renewal fails</button></form>
            </div>
          </article>
        )}
      </div>
    </section>
  );
}
