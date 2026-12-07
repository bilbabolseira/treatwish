import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { hasAccess } from "@treatwish/core";
import { SignUpForm } from "@/components/forms";
import { JoinShell, OrderSummary } from "@/components/JoinShell";
import { PRICE } from "@/components/sections";
import { currentMember } from "@/lib/server/auth";

export const metadata: Metadata = { title: "Join the club", description: `Join treatwish. for ${PRICE} a month. No contract, cancel online anytime.` };

export default async function Join() {
  const m = await currentMember();
  if (m) redirect(hasAccess(m.membership) ? "/account" : "/join/checkout");
  return (
    <JoinShell
      step={1}
      title="Join the club."
      intro="Create your account. It takes a minute, and you can cancel online whenever you like."
      aside={<OrderSummary price={PRICE} lines={["VAT included, billed monthly", "No contract, cancel anytime", "Benefits from day one"]} />}
    >
      <SignUpForm />
    </JoinShell>
  );
}
