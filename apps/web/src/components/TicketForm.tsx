"use client";

import { useActionState, useEffect, useState } from "react";
import { formatGBP } from "@treatwish/core";
import { buyTickets, claimFreeEntry } from "@/lib/server/actions";

/** Live countdown to a closing time. Renders the server's numbers first, then ticks every second. */
export function Countdown({ closesAt, compact = false }: { closesAt: string; compact?: boolean }) {
  const end = new Date(closesAt).getTime();
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    const t = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(t);
  }, []);
  const left = Math.max(0, end - now);
  const parts = [
    [Math.floor(left / 86_400_000), "days"],
    [Math.floor(left / 3_600_000) % 24, "hrs"],
    [Math.floor(left / 60_000) % 60, "mins"],
    [Math.floor(left / 1000) % 60, "secs"],
  ] as const;
  if (compact) {
    return (
      <span data-countdown={closesAt} suppressHydrationWarning>
        {left === 0 ? "Closed" : `${parts[0][0]}d ${parts[1][0]}h ${parts[2][0]}m`}
      </span>
    );
  }
  return (
    <div data-countdown={closesAt} role="timer" aria-label="Time left to enter" className="grid grid-cols-4 gap-2">
      {parts.map(([n, label]) => (
        <div key={label} className="rounded-[14px] bg-plum px-2 py-2.5 text-center text-cream">
          <span suppressHydrationWarning className="block font-serif text-[26px] leading-none font-bold tabular-nums">{String(n).padStart(2, "0")}</span>
          <span className="mt-1 block text-[11px] font-semibold tracking-[.14em] text-[#EAD7DF] uppercase">{label}</span>
        </div>
      ))}
    </div>
  );
}

type Props = {
  slug: string;
  pricePence: number;
  /** Entries in the draw so far (paid, free and included), for the live chance. */
  entriesSoFar: number;
  maxPerPerson: number;
  /** Paid tickets this person can still buy. */
  available: number;
  /** Paid tickets already held. */
  holds: number;
  shortcuts: readonly number[];
  question: { question: string; options: string[] };
  signedIn: boolean;
};

const fmt = (n: number) => n.toLocaleString("en-GB");

export function TicketForm({ slug, pricePence, entriesSoFar, maxPerPerson, available, holds, shortcuts, question, signedIn }: Props) {
  const [state, action, pending] = useActionState(buyTickets, undefined);
  const [qty, setQty] = useState(() => Math.min(Number(state?.values?.quantity) || shortcuts[1] || shortcuts[0] || 1, Math.max(available, 1)));
  const set = (n: number) => setQty(Math.max(1, Math.min(available, n)));
  const total = formatGBP(qty * pricePence);
  const picks = shortcuts.filter((n) => n <= available);

  if (available === 0) {
    return (
      <p className="rounded-[18px] border border-line bg-soft px-5 py-4 text-[15px]">
        You hold {fmt(holds)} tickets, the maximum of {maxPerPerson} per person for this draw. Good luck!
      </p>
    );
  }

  return (
    <form action={action} className="grid gap-5" noValidate data-ticket-form data-price={pricePence} data-available={available} data-entries={entriesSoFar}>
      <input type="hidden" name="draw" value={slug} />
      <input type="hidden" name="quantity" value={qty} />

      <fieldset>
        <legend className="mb-3 text-[15px] font-semibold">1. How many tickets?</legend>
        <div className={`grid gap-2 ${picks.length === 3 ? "grid-cols-3" : "grid-cols-4"}`}>
          {picks.map((n) => (
            <button
              key={n}
              type="button"
              onClick={() => set(n)}
              aria-pressed={qty === n}
              data-qty={n}
              className={`min-h-[60px] rounded-[14px] border-2 px-1 leading-tight transition-colors ${
                qty === n ? "border-plum bg-plum text-cream" : "border-line bg-panel text-ink hover:border-plum"
              }`}
            >
              <span className="block text-lg font-bold">{n}</span>
              <span className={`block text-xs ${qty === n ? "text-[#EAD7DF]" : "text-muted"}`}>{formatGBP(n * pricePence)}</span>
            </button>
          ))}
        </div>
        <div className="mt-3 flex items-center justify-between gap-3 rounded-[14px] border border-line bg-panel p-2">
          <button type="button" onClick={() => set(qty - 1)} disabled={qty <= 1} data-step="-1" aria-label="One fewer ticket" className="grid size-11 place-items-center rounded-full bg-soft text-2xl font-semibold text-accent disabled:opacity-40">−</button>
          <p className="text-center text-[15px]" aria-live="polite">
            <b className="text-lg" data-qty-value>{qty}</b> {qty === 1 ? "ticket" : "tickets"}
          </p>
          <button type="button" onClick={() => set(qty + 1)} disabled={qty >= available} data-step="1" aria-label="One more ticket" className="grid size-11 place-items-center rounded-full bg-soft text-2xl font-semibold text-accent disabled:opacity-40">+</button>
        </div>
        <p className="mt-2 text-[13px] text-muted">
          {formatGBP(pricePence)} per ticket, VAT included. Up to {maxPerPerson} per person{holds > 0 ? `; you already hold ${fmt(holds)}` : ""}.
        </p>
      </fieldset>

      <fieldset>
        <legend className="mb-3 text-[15px] font-semibold">2. Answer the question</legend>
        <p className="mb-3">{question.question}</p>
        <div className="grid gap-2 sm:grid-cols-3" key={state?.values?.answer ?? ""}>
          {question.options.map((o) => (
            <label key={o} className="flex min-h-12 cursor-pointer items-center gap-2.5 rounded-[14px] border border-line bg-panel px-3 has-[:checked]:border-plum has-[:checked]:bg-soft">
              <input type="radio" name="answer" value={o} defaultChecked={state?.values?.answer === o} className="size-5 accent-plum" aria-invalid={state?.field === "answer" || undefined} />
              <span className="font-medium">{o}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <div className="rounded-[18px] bg-soft p-5">
        <div className="flex items-baseline justify-between gap-3">
          <span className="font-semibold">Total</span>
          <span className="font-serif text-[34px] leading-none font-bold text-accent" data-total>{total}</span>
        </div>
        <p className="mt-2 text-[13px] text-muted">
          Your chance right now: <b className="text-ink" data-odds>{fmt(qty)} in {fmt(entriesSoFar + qty)}</b>. It changes as more people enter, until entries close.
        </p>
      </div>

      <label className="flex items-start gap-3 text-sm">
        <input type="checkbox" name="confirm" value="yes" defaultChecked={state?.values?.confirm === "yes"} className="mt-px size-[22px] flex-none accent-plum" aria-invalid={state?.field === "confirm" || undefined} />
        <span>
          I’m 18 or over, I live in England, Scotland or Wales, and I accept the <a href="/legal/draw-terms" target="_blank">draw terms</a>.
        </span>
      </label>

      <p className="min-h-[1em] text-sm font-medium text-error" role="alert" aria-live="polite">{state?.error}</p>

      <button className="btn min-h-14 w-full text-base" type="submit" disabled={pending}>
        {pending ? "Taking you to payment…" : `Buy ${qty} ${qty === 1 ? "ticket" : "tickets"} · ${total}`}
      </button>
      <p className="-mt-2 text-center text-[13px] text-muted">
        {signedIn ? "You’ll pay on our payment provider’s secure page." : "You’ll log in or create your account first, then pay securely."}
      </p>
    </form>
  );
}

/** Online free entry: same question, one per person per draw. */
export function FreeEntryForm({ slug, question, claimed, signedIn }: { slug: string; question: { question: string; options: string[] }; claimed: boolean; signedIn: boolean }) {
  const [state, action, pending] = useActionState(claimFreeEntry, undefined);
  if (claimed) return <p className="mt-4 rounded-[14px] bg-soft px-4 py-3 text-sm font-semibold">You’ve claimed your free entry for this draw. Good luck!</p>;
  return (
    <form action={action} className="mt-4 grid gap-4 rounded-[18px] bg-soft p-5" noValidate data-free-form>
      <input type="hidden" name="draw" value={slug} />
      <p className="font-semibold">{question.question}</p>
      <div className="grid gap-2 sm:grid-cols-3" key={state?.values?.answer ?? ""}>
        {question.options.map((o) => (
          <label key={o} className="flex min-h-11 cursor-pointer items-center gap-2.5 rounded-[12px] border border-line bg-panel px-3 has-[:checked]:border-plum">
            <input type="radio" name="answer" value={o} defaultChecked={state?.values?.answer === o} className="size-5 accent-plum" />
            <span className="font-medium">{o}</span>
          </label>
        ))}
      </div>
      <label className="flex items-start gap-3 text-sm">
        <input type="checkbox" name="confirm" value="yes" defaultChecked={state?.values?.confirm === "yes"} className="mt-px size-[22px] flex-none accent-plum" />
        <span>I’m 18 or over, I live in England, Scotland or Wales, and I accept the <a href="/legal/draw-terms" target="_blank">draw terms</a>.</span>
      </label>
      <p className="min-h-[1em] text-sm font-medium text-error" role="alert" aria-live="polite">{state?.error}</p>
      <button className="btn btn-ghost min-h-12 w-full" type="submit" disabled={pending}>
        {pending ? "Adding your entry…" : signedIn ? "Claim my free entry" : "Create a free account to claim"}
      </button>
    </form>
  );
}
