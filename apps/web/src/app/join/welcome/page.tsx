import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { hasAccess, planFor } from "@treatwish/core";
import { Star } from "@/components/icons";
import { JoinShell } from "@/components/JoinShell";
import { MemberCardStage } from "@/components/MemberCard";
import { currentMember } from "@/lib/server/auth";

export const metadata: Metadata = { title: "Welcome", robots: { index: false } };

export default async function Welcome() {
  const m = await currentMember();
  if (!m) redirect("/login");
  if (!hasAccess(m.membership)) redirect("/join/plans");
  const plan = planFor(m.membership.planId);
  return (
    <JoinShell step={4} title={`Welcome to the club, ${m.firstName}.`} intro={`Your ${plan.name} membership is active from today.`} aside={<MemberCardStage label="Your treatwish. member card" />}>
      <Star className="mb-4 size-10 fill-gold" />
      <h2 className="text-2xl">What’s next</h2>
      <ol className="mt-5 grid list-decimal gap-3 pl-5 text-muted">
        <li>Download the treatwish. app and sign in with {m.email}.</li>
        <li>Find your digital member card and start using your benefits.</li>
        {plan.weeklyDrawTickets > 0 && <li>Your {plan.weeklyDrawTickets} weekly draw ticket{plan.weeklyDrawTickets > 1 ? "s are" : " is"} already in this week’s draw, and we’ll add them every week.</li>}
        {plan.bigDrawTicketsPerMonth > 0 && <li>Your {plan.bigDrawTicketsPerMonth} big-draw tickets for this month are in. See the numbers in My account.</li>}
        <li>Manage or cancel your membership anytime in My account.</li>
      </ol>
      <div className="mt-8 grid gap-3 sm:grid-cols-2">
        <Link href="/account" className="btn">Go to My account</Link>
        <Link href="/app" className="btn btn-ghost">Get the app</Link>
      </div>
    </JoinShell>
  );
}
