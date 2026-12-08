import Link from "next/link";
import { slogan } from "@/lib/brand";
import { primaryCta } from "@/lib/config";
import { FAQS } from "@/content/faq";
import { MemberCardStage } from "@/components/MemberCard";
import {
  BrandWall, CategoryGrid, CtaBand, DrawsStatus, FactsStrip, FaqList, JOIN_STEPS, Pillars, PRICE, PriceCard, PrizeGallery, RewardsPromise, Steps,
} from "@/components/sections";

export default function Home() {
  return (
    <>
      <section className="pt-[clamp(28px,5vw,64px)] pb-[clamp(40px,6vw,80px)]">
        <div className="wrap grid items-center gap-[clamp(32px,5vw,64px)] lg:grid-cols-[1.05fr_1fr]">
          <div>
            <p className="mb-[18px] font-serif text-[clamp(19px,2.4vw,24px)] font-medium italic text-accent">{slogan}</p>
            <h1 className="mb-[18px]">A little more from everyday life.</h1>
            <p className="lead mb-7">
              Everyday savings, gift cards, cashback and the chance of something extraordinary. Join free, or choose a membership from {PRICE} a month.
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <Link href={primaryCta.href} className="btn">{primaryCta.label}</Link>
              <Link href="/how-it-works" className="btn btn-ghost">How it works</Link>
            </div>
          </div>
          <MemberCardStage photo="hero" />
        </div>
      </section>

      <FactsStrip />

      <section className="band" id="club">
        <div className="wrap">
          <div className="grid gap-7 lg:grid-cols-2 lg:items-end">
            <h2>Everything your membership gives you.</h2>
            <p className="lead">
              treatwish. is a membership club for people across England, Scotland and Wales: one monthly membership that helps you save on the
              things you already buy, with the chance of something extraordinary along the way.
            </p>
          </div>
          <Pillars />
        </div>
      </section>

      <section className="band bg-soft">
        <div className="wrap">
          <h2>Benefits for every part of life</h2>
          <p className="lead mt-3.5">From the weekly shop to your next getaway.</p>
          <CategoryGrid />
          <Link href="/benefits" className="mt-6 inline-block font-semibold">Explore benefits</Link>
        </div>
      </section>

      <BrandWall />

      <section className="band">
        <div className="wrap grid items-center gap-8 lg:grid-cols-2">
          <div>
            <h2>One membership. Simple and fair.</h2>
            <p className="lead mt-4">
              treatwish. is designed to be worth it every month, even if you never win a thing. Real, usable benefits, clear pricing and no catches.
            </p>
          </div>
          <PriceCard />
        </div>
      </section>

      <section className="band bg-soft">
        <div className="wrap">
          <h2>Extraordinary rewards, done properly.</h2>
          <p className="lead mt-3.5">Prize draws for the things worth getting excited about.</p>
          <PrizeGallery />
          <div className="mb-8"><DrawsStatus /></div>
          <RewardsPromise />
        </div>
      </section>

      <section className="band">
        <div className="wrap">
          <h2>Join in three steps</h2>
          <Steps steps={JOIN_STEPS} />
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
