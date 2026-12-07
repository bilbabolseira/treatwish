import Link from "next/link";
import { slogan } from "@/lib/brand";
import { primaryCta } from "@/lib/config";
import { FAQS } from "@/content/faq";
import { MemberCardStage } from "@/components/MemberCard";
import { CategoryGrid, CtaBand, FactsStrip, FaqList, Pillars, PriceCard, RewardChips, RewardsPromise, Steps } from "@/components/sections";

export default function Home() {
  return (
    <>
      <section className="pt-[clamp(28px,5vw,64px)] pb-[clamp(40px,6vw,80px)]">
        <div className="wrap grid items-center gap-[clamp(32px,5vw,64px)] lg:grid-cols-[1.05fr_1fr]">
          <div>
            <p className="mb-[18px] font-serif text-[clamp(19px,2.4vw,24px)] font-medium italic text-accent">{slogan}</p>
            <h1 className="mb-[18px]">Good things are coming.</h1>
            <p className="lead mb-7">
              Everyday savings. Exclusive benefits. Extraordinary possibilities. One simple membership, coming soon to Great Britain.
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <Link href={primaryCta.href} className="btn">{primaryCta.label}</Link>
              <Link href="/how-it-works" className="btn btn-ghost">How it will work</Link>
            </div>
          </div>
          <MemberCardStage />
        </div>
      </section>

      <FactsStrip />

      <section className="band" id="club">
        <div className="wrap">
          <div className="grid gap-7 lg:grid-cols-2 lg:items-end">
            <h2>A little more from everyday life.</h2>
            <p className="lead">
              treatwish. is a membership club we’re building for people across England, Scotland and Wales. The idea is simple: one monthly
              membership that helps you save on the things you already buy, with the chance of something extraordinary along the way.
            </p>
          </div>
          <Pillars />
        </div>
      </section>

      <section className="band bg-soft">
        <div className="wrap">
          <h2>Benefits we’re planning</h2>
          <p className="lead mt-3.5">Here are the categories we’re working on. Tell us which matter most to you when you join the waiting list.</p>
          <CategoryGrid />
          <Link href="/benefits" className="mt-6 inline-block font-semibold">More about benefits</Link>
        </div>
      </section>

      <section className="band">
        <div className="wrap grid items-center gap-8 lg:grid-cols-2">
          <div>
            <h2>One membership. Simple and fair.</h2>
            <p className="lead mt-4">
              We want treatwish. to be worth it every month, even if you never win a thing. That means real, usable benefits, clear pricing and no catches.
            </p>
          </div>
          <PriceCard />
        </div>
      </section>

      <section className="band bg-soft">
        <div className="wrap">
          <h2>Extraordinary rewards, done properly.</h2>
          <p className="lead mt-3.5">Further down the line, we plan to run prize draws for rewards worth getting excited about. No draws are running yet.</p>
          <RewardChips />
          <RewardsPromise />
        </div>
      </section>

      <section className="band">
        <div className="wrap">
          <h2>What happens next</h2>
          <Steps
            steps={[
              { title: "Join the waiting list", body: "It takes a minute and costs nothing. Tell us what you’d like from treatwish." },
              { title: "We shape the club", body: "Your answers help us choose the benefits and partners worth having." },
              { title: "You hear first", body: "We’ll email you when membership opens, with everything you need to decide." },
            ]}
          />
        </div>
      </section>

      <section className="band pt-0">
        <div className="wrap">
          <h2 className="mb-3">Questions</h2>
          <FaqList faqs={FAQS.slice(0, 5)} />
          <Link href="/faq" className="mt-6 inline-block font-semibold">See all questions</Link>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
