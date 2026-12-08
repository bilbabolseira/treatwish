import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { hasAccess, isPlanId, planFor, splitVat, formatGBP } from "@treatwish/core";
import { planFeatures } from "@/components/plans";
import { CheckoutForm } from "@/components/forms";
import { Icon } from "@/components/icons";
import { JoinShell, OrderSummary } from "@/components/JoinShell";
import { testMode } from "@/lib/config";
import { currentMember } from "@/lib/server/auth";

export const metadata: Metadata = { title: "Payment", robots: { index: false } };

export default async function Checkout({ searchParams }: { searchParams: Promise<{ declined?: string; plan?: string }> }) {
  const { declined, plan: planId = "" } = await searchParams;
  const m = await currentMember();
  if (!m) redirect(isPlanId(planId) ? `/join?plan=${planId}` : "/join");
  if (hasAccess(m.membership)) redirect("/account");
  if (!isPlanId(planId)) redirect("/join/plans");
  const plan = planFor(planId);
  const PRICE = formatGBP(plan.pricePence);
  const { net, vat } = splitVat(plan.pricePence);
  return (
    <JoinShell
      step={3}
      title={`Nearly there, ${m.firstName}.`}
      intro="Check your membership, then pay securely with your card."
      aside={<OrderSummary name={`${plan.name} membership`} price={PRICE} lines={[...planFeatures(plan).slice(0, -1), "Renews monthly, cancel online anytime"]} />}
    >
      <h2 className="text-2xl">Your membership</h2>
      {declined && (
        <p role="alert" className="mt-4 rounded-[14px] border border-error px-4 py-3 text-sm font-medium text-error">
          Your payment didn’t go through and you haven’t been charged. Please try again or use another card.
        </p>
      )}
      <dl className="my-6 grid grid-cols-[1fr_auto] gap-y-2 text-[15px]">
        <dt className="text-muted">{plan.name} membership, monthly</dt><dd className="text-right font-semibold">{PRICE}</dd>
        <dt className="text-muted">of which VAT (20%)</dt><dd className="text-right text-muted">{formatGBP(vat)}</dd>
        <dt className="text-muted">Price before VAT</dt><dd className="text-right text-muted">{formatGBP(net)}</dd>
        <dt className="border-t border-line pt-3 font-semibold">Due today</dt><dd className="border-t border-line pt-3 text-right font-serif text-2xl font-bold text-accent">{PRICE}</dd>
      </dl>
      <CheckoutForm price={PRICE} plan={plan.id} />
      <p className="mt-4 text-center text-sm"><a href="/join/plans">Change plan</a></p>
      <p className="mt-5 flex items-start gap-2 text-[13px] text-muted">
        <span className="flex-none text-accent"><Icon name="shield" className="size-5" /></span>
        You’ll enter your card on our payment provider’s secure page. treatwish. never sees or stores your full card number.
        {testMode && " Test mode: no real payment will be taken."}
      </p>
    </JoinShell>
  );
}
