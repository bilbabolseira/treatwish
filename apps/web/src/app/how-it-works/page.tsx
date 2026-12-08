import type { Metadata } from "next";
import { Icon } from "@/components/icons";
import { CtaBand, JOIN_STEPS, PageHero, Steps } from "@/components/sections";

export const metadata: Metadata = { title: "How it works", description: "How treatwish. membership works: join online, use your benefits in the app, cancel whenever you like." };

const SPLIT = [
  { icon: "card", title: "On the website", body: "Join, manage your membership, see your payments and cancel online, all in one place." },
  { icon: "phone", title: "In the app", body: "Your digital member card, benefits, gift cards and cashback, ready on your phone wherever you are." },
  { icon: "shield", title: "Always clear", body: "One price, no hidden fees, and published terms for membership and for every prize draw." },
] as const;

export default function HowItWorks() {
  return (
    <>
      <PageHero eyebrow="How it works" title="Simple to join. Easy to use. Yours to cancel." photo="app">
        One membership for everyday benefits, with the chance of something extraordinary.
      </PageHero>
      <section className="band">
        <div className="wrap">
          <h2>Three steps</h2>
          <Steps steps={JOIN_STEPS} />
        </div>
      </section>
      <section className="band bg-soft">
        <div className="wrap">
          <h2>Website and app, working together</h2>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {SPLIT.map((s) => (
              <article key={s.title} className="rounded-card border border-line bg-panel p-7">
                <div className="mb-[18px] grid size-[46px] place-items-center rounded-[14px] bg-soft text-accent"><Icon name={s.icon} /></div>
                <h3 className="mb-2">{s.title}</h3>
                <p className="text-muted">{s.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
