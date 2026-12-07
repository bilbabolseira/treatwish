import type { Metadata } from "next";
import { CtaBand, PageHero } from "@/components/sections";

export const metadata: Metadata = { title: "About us", description: "Why we’re building treatwish., a membership club for Great Britain." };

const VALUES = [
  ["Worth it every month", "Membership has to earn its place in your budget through everyday benefits, not through the hope of a win."],
  ["Honest by default", "We only show partners, offers and prizes that are real and agreed. No made-up winners or reviews."],
  ["Easy to leave", "If treatwish. stops being right for you, you can cancel online without a fuss."],
  ["Fair rewards", "Every prize draw has published rules and a genuine free way to enter."],
];

export default function About() {
  return (
    <>
      <PageHero eyebrow="About us" title="Why we started treatwish." photo="about">
        A membership club for people across England, Scotland and Wales.
      </PageHero>
      <section className="band">
        <div className="wrap grid gap-10 lg:grid-cols-[1fr_1.2fr]">
          <h2>Our idea</h2>
          <div className="grid gap-5 text-[17px] text-muted">
            <p>
              Everyday costs add up. We think a good membership should give something back on the things people already buy, and make it simple
              to see what you get for your money.
            </p>
            <p>
              So we built one monthly membership: everyday savings, gift cards and cashback, and the chance of something
              extraordinary through transparent prize draws.
            </p>
          </div>
        </div>
      </section>
      <section className="band bg-soft">
        <div className="wrap">
          <h2>What we stand for</h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {VALUES.map(([t, b]) => (
              <div key={t} className="rounded-card border border-line bg-panel p-7">
                <h3 className="mb-2">{t}</h3>
                <p className="text-muted">{b}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
