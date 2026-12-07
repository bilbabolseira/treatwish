"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { BENEFIT_CATEGORIES, MAX_INTERESTS, NATIONS, PRICE_FIT, DEFAULT_PLAN, formatGBP } from "@treatwish/core";
import { Star } from "./icons";

const UTM_KEYS = ["utm_source", "utm_medium", "utm_campaign", "utm_content"] as const;
const label = "mb-2 block text-[15px] font-semibold";

export function WaitlistForm() {
  const [interests, setInterests] = useState<string[]>([]);
  const [error, setError] = useState("");
  const [state, setState] = useState<"idle" | "sending" | "done">("idle");
  const utm = useRef<Record<string, string>>({});
  const doneRef = useRef<HTMLDivElement>(null);

  // Carry ad campaign tags into the sign-up so cost per sign-up can be measured per channel.
  useEffect(() => {
    try {
      const q = new URLSearchParams(window.location.search);
      for (const k of UTM_KEYS) {
        const v = (q.get(k) ?? sessionStorage.getItem(k) ?? "").slice(0, 100);
        if (v) {
          utm.current[k] = v;
          sessionStorage.setItem(k, v);
        }
      }
    } catch {}
  }, []);

  useEffect(() => {
    if (state === "done") doneRef.current?.focus();
  }, [state]);

  function toggle(name: string) {
    setInterests((cur) => (cur.includes(name) ? cur.filter((x) => x !== name) : cur.length < MAX_INTERESTS ? [...cur, name] : cur));
  }

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    const f = new FormData(e.currentTarget);
    const payload = {
      email: String(f.get("email") ?? ""),
      firstName: String(f.get("firstName") ?? "") || undefined,
      nation: String(f.get("nation") ?? ""),
      interests,
      priceFit: String(f.get("priceFit") ?? "") || undefined,
      over18: f.get("over18") === "yes",
      consent: f.get("consent") === "yes",
      company: String(f.get("company") ?? ""),
      utmSource: utm.current.utm_source,
      utmMedium: utm.current.utm_medium,
      utmCampaign: utm.current.utm_campaign,
      utmContent: utm.current.utm_content,
    };
    if (!payload.nation) return setError("Please tell us where you live.");
    if (!payload.over18) return setError("You need to be 18 or over to join.");
    if (!payload.consent) return setError("Please tick the box so we can email you about the launch.");

    setState("sending");
    try {
      const r = await fetch("/api/waitlist", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
      const data = (await r.json().catch(() => ({}))) as { ok?: boolean; error?: string };
      if (!r.ok || !data.ok) throw new Error(data.error ?? "Sorry, something went wrong. Please try again in a moment.");
      setState("done");
    } catch (x) {
      setError(x instanceof Error ? x.message : "Sorry, something went wrong. Please try again in a moment.");
      setState("idle");
    }
  }

  if (state === "done") {
    return (
      <div ref={doneRef} tabIndex={-1} role="status" className="rounded-panel bg-bg px-6 py-10 text-center text-ink">
        <Star className="mx-auto mb-3.5 size-[46px] fill-gold" />
        <h3 className="mb-2.5 text-3xl">You’re on the list.</h3>
        <p className="text-muted">Thank you. We’ll be in touch as soon as treatwish. is ready.</p>
      </div>
    );
  }

  return (
    <form
      noValidate
      onSubmit={onSubmit}
      className="grid gap-[22px] rounded-panel bg-bg p-[clamp(22px,4vw,40px)] text-ink shadow-[0_30px_60px_-30px_rgba(0,0,0,.5)]"
    >
      <p className="hidden" aria-hidden="true">
        <label>
          Leave this empty <input name="company" tabIndex={-1} autoComplete="off" />
        </label>
      </p>
      <div>
        <label htmlFor="email" className={label}>Email address</label>
        <input id="email" name="email" type="email" autoComplete="email" inputMode="email" required placeholder="you@example.co.uk" className="field" />
      </div>
      <div>
        <label htmlFor="firstName" className={label}>
          First name <span className="font-normal text-muted">(optional)</span>
        </label>
        <input id="firstName" name="firstName" type="text" autoComplete="given-name" className="field" />
      </div>
      <div>
        <label htmlFor="nation" className={label}>Where do you live?</label>
        <select id="nation" name="nation" required defaultValue="" className="field">
          <option value="">Choose one</option>
          {NATIONS.map((n) => <option key={n}>{n}</option>)}
        </select>
      </div>
      <fieldset>
        <legend className={label}>
          Which benefits would you use most? <span className="font-normal text-muted">(pick up to {MAX_INTERESTS})</span>
        </legend>
        <div className="flex flex-wrap gap-2">
          {BENEFIT_CATEGORIES.map(({ name }) => {
            const checked = interests.includes(name);
            const disabled = !checked && interests.length >= MAX_INTERESTS;
            return (
              <label key={name} className="relative has-[:focus-visible]:outline-3 has-[:focus-visible]:outline-offset-3 has-[:focus-visible]:outline-gold rounded-full">
                <input type="checkbox" className="peer absolute inset-0 cursor-pointer opacity-0" checked={checked} disabled={disabled} onChange={() => toggle(name)} />
                <span className="inline-flex min-h-11 cursor-pointer items-center rounded-full border-[1.5px] border-line bg-panel px-4 text-sm font-medium transition-colors peer-checked:border-accent peer-checked:bg-accent peer-checked:text-button-ink peer-disabled:cursor-not-allowed peer-disabled:opacity-45">
                  {name}
                </span>
              </label>
            );
          })}
        </div>
      </fieldset>
      <div>
        <label htmlFor="priceFit" className={label}>
          Would {formatGBP(DEFAULT_PLAN.pricePence)} a month feel worth it, if the benefits suited you?
        </label>
        <select id="priceFit" name="priceFit" defaultValue="" className="field">
          <option value="">Choose one (optional)</option>
          {PRICE_FIT.map((p) => <option key={p}>{p}</option>)}
        </select>
      </div>
      <label className="flex items-start gap-3 text-sm">
        <input type="checkbox" name="over18" value="yes" required className="mt-px size-[22px] flex-none accent-plum" />
        <span>I’m 18 or over.</span>
      </label>
      <label className="flex items-start gap-3 text-sm">
        <input type="checkbox" name="consent" value="yes" required className="mt-px size-[22px] flex-none accent-plum" />
        <span>
          Please email me about the treatwish. launch. I can unsubscribe at any time. Read our <Link href="/legal/privacy">privacy policy</Link>.
        </span>
      </label>
      <p className="min-h-[1em] text-sm font-medium text-error" role="alert" aria-live="polite">{error}</p>
      <button className="btn min-h-14 w-full text-base" type="submit" disabled={state === "sending"}>
        {state === "sending" ? "Joining…" : "Join the waiting list"}
      </button>
      <p className="m-0 text-center text-[13px] text-muted">No payment required today.</p>
    </form>
  );
}
