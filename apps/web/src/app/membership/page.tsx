import type { Metadata } from "next";
import { FAQS } from "@/content/faq";
import { CtaBand, FaqList, PageHero, PRICE } from "@/components/sections";
import { PlanCards, PlansSmallPrint } from "@/components/plans";
import { primaryCta } from "@/lib/config";

export const metadata: Metadata = { title: "Membership", description: `Join treatwish. free, or choose Essential, Plus or Premium from ${PRICE} a month, VAT included. Cancel online.` };

export default function Membership() {
  return (
    <>
      <PageHero eyebrow="Membership" title="Join free. Upgrade for more." photo="membership">
        Start with a free account, then choose the membership that suits you, from {PRICE} a month. VAT included, no contract, cancel online.
      </PageHero>
      <section className="band">
        <div className="wrap">
          <h2>Choose your membership</h2>
          <p className="lead mt-3">Every membership includes all member benefits. Plus and Premium also put tickets into the draws for you, every week.</p>
          <div className="mt-10">
            <PlanCards href={(p) => `/join?plan=${p.id}`} free={{ href: primaryCta.href, label: "Join free" }} />
          </div>
          <PlansSmallPrint />
          <ul className="mt-12 grid gap-6 text-muted md:grid-cols-3">
            <li><b className="block text-ink">Monthly, not annual</b>You’re billed once a month, on the day you joined.</li>
            <li><b className="block text-ink">Cancel online</b>From My account, in a couple of taps. No phone calls, no forms.</li>
            <li><b className="block text-ink">Keep what you’ve paid for</b>If you cancel, your benefits and included tickets carry on until the end of that month.</li>
          </ul>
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
