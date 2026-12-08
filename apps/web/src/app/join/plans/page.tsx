import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { hasAccess } from "@treatwish/core";
import { PlanCards, PlansSmallPrint } from "@/components/plans";
import { currentMember } from "@/lib/server/auth";

export const metadata: Metadata = { title: "Choose your membership", robots: { index: false } };

export default async function Plans() {
  const m = await currentMember();
  if (!m) redirect("/join");
  if (hasAccess(m.membership)) redirect("/account");
  return (
    <section className="band bg-soft">
      <div className="wrap">
        <p className="font-serif text-xl italic text-accent">Your free account is ready, {m.firstName}.</p>
        <h1 className="mt-2 max-w-[20ch] text-[clamp(34px,5.5vw,52px)]">Get more from every month.</h1>
        <p className="lead mt-4">
          A membership adds everyday discounts and cashback, and Plus and Premium put tickets into the draws for you, every week. Or carry on with your free account.
        </p>
        <div className="mt-10">
          <PlanCards href={(p) => `/join/checkout?plan=${p.id}`} free={{ href: "/account", label: "Continue free" }} />
        </div>
        <PlansSmallPrint />
      </div>
    </section>
  );
}
