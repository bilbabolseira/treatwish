import type { Metadata } from "next";
import { BrandWall, CategoryGrid, CtaBand, PageHero, Pillars } from "@/components/sections";

export const metadata: Metadata = { title: "Benefits", description: "treatwish. member benefits: everyday savings, gift cards, cashback and more." };

export default function Benefits() {
  return (
    <>
      <PageHero eyebrow="Benefits" title="Savings on the things you already buy." photo="savings">
        Member benefits across the places you shop, eat and travel, all in the treatwish. app.
      </PageHero>
      <section className="band">
        <div className="wrap">
          <h2>What your membership is for</h2>
          <Pillars />
        </div>
      </section>
      <section className="band bg-soft">
        <div className="wrap">
          <h2>Benefit categories</h2>
          <CategoryGrid />
        </div>
      </section>
      <BrandWall />

      <CtaBand />
    </>
  );
}
