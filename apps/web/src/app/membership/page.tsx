import type { Metadata } from "next";
import { FAQS } from "@/content/faq";
import { CtaBand, FaqList, PageHero, PRICE, PriceCard } from "@/components/sections";

export const metadata: Metadata = { title: "Membership", description: `One treatwish. membership at ${PRICE} a month, VAT included. No hidden fees. Cancel online.` };

export default function Membership() {
  return (
    <>
      <PageHero eyebrow="Membership" title="One plan. Every benefit.">
        {PRICE} a month, VAT included. No tiers to compare, no hidden fees and no long contract.
      </PageHero>
      <section className="band">
        <div className="wrap grid items-start gap-10 lg:grid-cols-2">
          <div className="grid gap-6">
            <h2>Worth it every month</h2>
            <p className="lead">
              Membership is designed to pay its way through everyday benefits alone. Prize draws, when they arrive, are a bonus, never the reason to join.
            </p>
            <ul className="grid gap-4 text-muted">
              <li><b className="block text-ink">Monthly, not annual</b>You’re billed once a month and can stop at any time.</li>
              <li><b className="block text-ink">Cancel online</b>From your account, in a couple of taps. No phone calls, no forms.</li>
              <li><b className="block text-ink">Reminders before renewals</b>We’ll keep you informed about your membership and any changes to it.</li>
            </ul>
          </div>
          <PriceCard />
        </div>
      </section>
      <section className="band pt-0">
        <div className="wrap">
          <h2 className="mb-3">Membership questions</h2>
          <FaqList faqs={FAQS.filter((f) => f.group === "Membership")} />
        </div>
      </section>
      <CtaBand />
    </>
  );
}
