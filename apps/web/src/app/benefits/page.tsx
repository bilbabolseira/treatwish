import type { Metadata } from "next";
import { CategoryGrid, CtaBand, PageHero, Pillars } from "@/components/sections";

export const metadata: Metadata = { title: "Benefits", description: "The benefit categories treatwish. is planning: everyday savings, gift cards, cashback and more." };

export default function Benefits() {
  return (
    <>
      <PageHero eyebrow="Benefits" title="Savings on the things you already buy.">
        We’re building a collection of member benefits across the places you shop, eat and travel. We’ll name partners and offers only once they’re confirmed.
      </PageHero>
      <section className="band">
        <div className="wrap">
          <h2>What membership is for</h2>
          <Pillars />
        </div>
      </section>
      <section className="band bg-soft">
        <div className="wrap">
          <h2>Categories we’re working on</h2>
          <CategoryGrid />
        </div>
      </section>
      <CtaBand title="Tell us what you’d use." body="When you join the waiting list you can pick the benefits that matter most to you. It helps us choose the right partners." />
    </>
  );
}
