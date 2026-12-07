import type { Metadata } from "next";
import { FAQS } from "@/content/faq";
import { CtaBand, DrawsStatus, FaqList, PageHero, PrizeGallery, RewardsPromise } from "@/components/sections";

export const metadata: Metadata = { title: "Rewards", description: "treatwish. prize draws: a free way to enter, clear rules and prizes secured first." };

export default function Rewards() {
  return (
    <>
      <PageHero eyebrow="Rewards" title="Extraordinary rewards, done properly." photo="rewards">
        Prize draws for cars, homes, travel and once-in-a-lifetime experiences.
      </PageHero>
      <section className="band">
        <div className="wrap">
          <h2>The kind of prizes we run</h2>
          <PrizeGallery />
          <DrawsStatus />
          <h2 className="mt-14 mb-6">Our promise</h2>
          <RewardsPromise />
        </div>
      </section>
      <section className="band pt-0">
        <div className="wrap">
          <h2 className="mb-3">Rewards questions</h2>
          <FaqList faqs={FAQS.filter((f) => f.group === "Rewards")} />
        </div>
      </section>
      <CtaBand />
    </>
  );
}
