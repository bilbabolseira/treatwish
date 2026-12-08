import Link from "next/link";
import { PLAN_LIST, formatGBP, type Plan } from "@treatwish/core";
import { Star } from "./icons";

/** Monthly value of a plan's included tickets at the ticket prices of the weekly (£2.99) and big (£6) draws. */
const WEEKLY_TICKET = 299;
const BIG_TICKET = 600;
export const includedValue = (p: Plan) => Math.round((p.weeklyDrawTickets * WEEKLY_TICKET * 52) / 12 + p.bigDrawTicketsPerMonth * BIG_TICKET);

export function planFeatures(p: Plan): string[] {
  const f = ["Every member benefit and discount", "Cashback and gift card savings in the app"];
  if (p.weeklyDrawTickets) f.push(`${p.weeklyDrawTickets} ticket${p.weeklyDrawTickets > 1 ? "s" : ""} in every £1,000 weekly draw, added for you`);
  if (p.bigDrawTicketsPerMonth) f.push(`${p.bigDrawTicketsPerMonth} tickets a month in the big draw: cars, homes or cash`);
  f.push("No contract. Cancel online anytime");
  return f;
}

const RECOMMENDED = "plus";

/** Paid membership cards. href builds the button link for each plan. */
export function PlanCards({ href, current, free }: { href: (p: Plan) => string; current?: string; free?: { href: string; label: string } }) {
  return (
    <div className={`grid gap-5 ${free ? "md:grid-cols-2 xl:grid-cols-4" : "md:grid-cols-3"}`}>
      {free && (
        <article className="grid content-start gap-4 rounded-panel border border-line bg-panel p-7" data-plan="free">
          <div>
            <h3 className="text-[26px]">Free account</h3>
            <p className="mt-1 text-sm text-muted">Enter draws and keep your tickets in one place.</p>
          </div>
          <p className="font-serif text-[44px] leading-none font-bold text-accent">£0</p>
          <ul className="grid gap-2.5 text-[15px]">
            {["Buy tickets in any draw", "1 free entry in every draw", "Your ticket numbers in your account"].map((x) => (
              <li key={x} className="flex gap-3"><Star className="mt-1.5 size-3.5 flex-none fill-gold" />{x}</li>
            ))}
          </ul>
          <Link href={free.href} className="btn btn-ghost mt-auto w-full">{free.label}</Link>
        </article>
      )}
      {PLAN_LIST.map((p) => {
        const top = p.id === RECOMMENDED;
        const value = includedValue(p);
        return (
          <article
            key={p.id}
            data-plan={p.id}
            className={`relative grid content-start gap-4 rounded-panel p-7 ${top ? "arc bg-plum text-cream shadow-[0_30px_60px_-30px_rgba(58,8,55,.6)]" : "border border-line bg-panel"}`}
          >
            {top && <span className="absolute top-6 right-6 rounded-full bg-gold px-3 py-1 text-xs font-bold tracking-wide text-charcoal uppercase">Our pick</span>}
            <div>
              <h3 className={`text-[26px] ${top ? "text-cream" : ""}`}>{p.name}</h3>
              <p className={`mt-1 text-sm ${top ? "text-peach" : "text-muted"}`}>{p.tagline}</p>
            </div>
            <p className={`font-serif text-[44px] leading-none font-bold ${top ? "text-cream" : "text-accent"}`}>
              {formatGBP(p.pricePence)}<span className="ml-1 font-sans text-base font-medium">/month</span>
            </p>
            {value > 0 && (
              <p className={`rounded-[12px] px-3 py-2 text-sm font-semibold ${top ? "bg-cream/12 text-cream" : "bg-soft text-ink"}`}>
                Includes tickets worth {formatGBP(value)} a month
              </p>
            )}
            <ul className="relative z-[1] grid gap-2.5 text-[15px]">
              {planFeatures(p).map((x) => (
                <li key={x} className="flex gap-3"><Star className="mt-1.5 size-3.5 flex-none fill-gold" />{x}</li>
              ))}
            </ul>
            {current === p.id ? (
              <p className="mt-auto text-center font-semibold">Your current plan</p>
            ) : (
              <Link href={href(p)} className={`btn relative z-[1] mt-auto w-full ${top ? "btn-light" : ""}`}>Choose {p.name}</Link>
            )}
          </article>
        );
      })}
    </div>
  );
}

export function PlansSmallPrint() {
  return (
    <p className="mt-5 text-[13px] text-muted">
      Prices include VAT and renew monthly until you cancel. Ticket values use today’s prices: {formatGBP(WEEKLY_TICKET)} per weekly ticket and{" "}
      {formatGBP(BIG_TICKET)} per big-draw ticket. Included tickets have the same chance as any other entry. Everyone can enter every draw for free.
    </p>
  );
}
