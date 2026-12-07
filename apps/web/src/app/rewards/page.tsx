import type { Metadata } from "next";
import { FAQS } from "@/content/faq";
import { CtaBand, FaqList, PageHero, RewardChips, RewardsPromise } from "@/components/sections";

export const metadata: Metadata = { title: "Rewards", description: "How treatwish. plans to run prize draws: a free way to enter, clear rules and prizes secured first. No draws are running yet." };

export default function Rewards() {
  return (
    <>
      <PageHero eyebrow="Rewards" title="Extraordinary rewards, done properly.">
        Further down the line, we plan to run prize draws for rewards worth getting excited about. No draws are running yet.
      </PageHero>
      <section className="band">
        <div className="wrap">
          <h2>The kind of prizes we’re planning</h2>
          <RewardChips />
          <h2 className="mt-12 mb-6">Our promise</h2>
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
