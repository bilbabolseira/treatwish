import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { hasAccess, isPlanId, planFor, formatGBP } from "@treatwish/core";
import { SignUpForm } from "@/components/forms";
import { JoinShell, OrderSummary } from "@/components/JoinShell";
import { currentMember } from "@/lib/server/auth";

export const metadata: Metadata = { title: "Join the club", description: "Create your free treatwish. account: enter prize draws, claim free entries and choose a membership when you’re ready." };

const safeNext = (n?: string) => (n && n.startsWith("/") && !n.startsWith("//") ? n : undefined);

export default async function Join({ searchParams }: { searchParams: Promise<{ next?: string; plan?: string }> }) {
  const { next, plan } = await searchParams;
  const m = await currentMember();
  if (m) redirect(safeNext(next) ?? (hasAccess(m.membership) ? "/account" : isPlanId(plan ?? "") ? `/join/checkout?plan=${plan}` : "/join/plans"));
  const chosen = plan && isPlanId(plan) ? planFor(plan) : null;
  return (
    <JoinShell
      step={1}
      title="Join the club. It’s free."
      intro={chosen ? `Create your account, then start your ${chosen.name} membership.` : "Create your free account in a minute. Enter draws, claim your free entries and upgrade to a membership whenever you like."}
      aside={
        chosen ? (
          <OrderSummary name={`${chosen.name} membership`} price={formatGBP(chosen.pricePence)} lines={["VAT included, billed monthly", "No contract, cancel anytime", "Benefits from day one"]} />
        ) : (
          <OrderSummary name="Free account" price="£0" per="" lines={["Buy tickets for any draw", "1 free entry in every draw", "All your ticket numbers in one place", "Upgrade to a membership anytime"]} />
        )
      }
    >
      <SignUpForm next={safeNext(next)} plan={chosen?.id} />
    </JoinShell>
  );
}
