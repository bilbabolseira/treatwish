import type { Metadata } from "next";
import Link from "next/link";
import { FAQS } from "@/content/faq";
import { listDraws } from "@/content/draws";
import { getStore } from "@/lib/server/store";
import { CtaBand, DrawsStatus, FaqList, PageHero, PrizeGallery, RewardsPromise, Steps } from "@/components/sections";
import { DRAW_STEPS, DrawCard, FreeEntry, PlayWell } from "@/components/draws";

export const metadata: Metadata = { title: "Rewards", description: "treatwish. prize draws: tickets £6.00 each including VAT, a free postal entry route, clear rules and prizes secured first." };
export const dynamic = "force-dynamic";

export default async function Rewards() {
  const draws = listDraws();
  const store = getStore();
  const sold = await Promise.all(draws.map((d) => store.countEntries(d.slug)));
  return (
    <>
      <PageHero eyebrow="Rewards" title="Life-changing prizes, done properly." photo="rewards">
        <p>Win the home, the car or the cash that changes everything, plus £1,000 every week. Tickets from £2.99, VAT included, and a free entry in every draw.</p>
        {draws.length > 0 && (
          <div className="mt-7 flex flex-wrap gap-3">
            <a href="#draws" className="btn">See the prizes</a>
            <Link href="#how" className="btn btn-ghost">How it works</Link>
          </div>
        )}
      </PageHero>

      <section id="draws" className="band">
        <div className="wrap">
          {draws.length > 0 ? (
            <>
              <div className="flex flex-wrap items-end justify-between gap-4">
                <h2>The big draws</h2>
                <p className="text-muted">VAT included · no hidden fees · 1 free entry each</p>
              </div>
              <div className="mt-8 grid gap-6 [grid-template-columns:repeat(auto-fill,minmax(min(100%,330px),1fr))]">
                {draws.map((d, i) => (d.kind === "big" ? <DrawCard key={d.slug} draw={d} sold={sold[i] ?? 0} /> : null))}
              </div>
              {draws.some((d) => d.kind === "weekly") && (
                <>
                  <div className="mt-16 flex flex-wrap items-end justify-between gap-4">
                    <h2>Every week</h2>
                    <p className="text-muted">Plus and Premium members get tickets in automatically</p>
                  </div>
                  <div className="mt-8 grid gap-6 [grid-template-columns:repeat(auto-fill,minmax(min(100%,330px),1fr))]">
                    {draws.map((d, i) => (d.kind === "weekly" ? <DrawCard key={d.slug} draw={d} sold={sold[i] ?? 0} /> : null))}
                  </div>
                </>
              )}
            </>
          ) : (
            <>
              <h2>The kind of prizes we run</h2>
              <PrizeGallery />
              <DrawsStatus />
            </>
          )}
        </div>
      </section>

      <section id="how" className="band bg-soft">
        <div className="wrap">
          <h2>How it works</h2>
          <Steps steps={DRAW_STEPS} />
          <h2 className="mt-14 mb-6">Our promise</h2>
          <RewardsPromise />
        </div>
      </section>

      <section className="band">
        <div className="wrap grid gap-6 lg:grid-cols-2">
          <FreeEntry />
          <PlayWell />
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
