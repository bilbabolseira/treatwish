import type { Metadata } from "next";
import { Icon } from "@/components/icons";
import { PageHero } from "@/components/sections";
import { company } from "@/lib/brand";

export const metadata: Metadata = { title: "Contact", description: "How to get in touch with treatwish." };

export default function Contact() {
  return (
    <>
      <PageHero eyebrow="Contact" title="We’d love to hear from you.">
        Questions, ideas or partnership enquiries: one inbox, read by a real person.
      </PageHero>
      <section className="band">
        <div className="wrap grid gap-4 md:grid-cols-2">
          <a href={`mailto:${company.email}`} className="group rounded-card border border-line bg-panel p-7 no-underline">
            <div className="mb-[18px] grid size-[46px] place-items-center rounded-[14px] bg-soft text-accent"><Icon name="mail" /></div>
            <h2 className="mb-2 text-2xl">Email</h2>
            <p className="font-semibold text-accent group-hover:underline">{company.email}</p>
          </a>
          <div className="rounded-card border border-line bg-panel p-7">
            <div className="mb-[18px] grid size-[46px] place-items-center rounded-[14px] bg-soft text-accent"><Icon name="user" /></div>
            <h2 className="mb-2 text-2xl">Post</h2>
            <address className="not-italic text-muted">
              {company.legalName}
              <br />
              {company.address.map((line) => (<span key={line}>{line}<br /></span>))}
            </address>
          </div>
        </div>
      </section>
    </>
  );
}
