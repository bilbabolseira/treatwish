import type { Metadata } from "next";
import { FAQS, type Faq } from "@/content/faq";
import { CtaBand, FaqList, PageHero } from "@/components/sections";
import { company } from "@/lib/brand";

export const metadata: Metadata = { title: "FAQs", description: "Answers to common questions about treatwish. membership, benefits, rewards and your data." };

const GROUPS: Faq["group"][] = ["Membership", "Benefits", "Rewards", "Your data"];

export default function FaqPage() {
  return (
    <>
      <PageHero eyebrow="FAQs" title="Questions, answered.">
        Can’t find what you’re looking for? Email us at <a href={`mailto:${company.email}`}>{company.email}</a>.
      </PageHero>
      <section className="band">
        <div className="wrap grid gap-12">
          {GROUPS.map((g) => (
            <div key={g}>
              <h2 className="mb-2 text-[28px]">{g}</h2>
              <FaqList faqs={FAQS.filter((f) => f.group === g)} />
            </div>
          ))}
        </div>
      </section>
      <CtaBand />
    </>
  );
}
