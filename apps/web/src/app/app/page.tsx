import type { Metadata } from "next";
import { CtaBand, PageHero } from "@/components/sections";
import { MemberCardStage } from "@/components/MemberCard";

export const metadata: Metadata = { title: "The app", description: "The treatwish. app for iPhone and Android is on its way." };

export default function AppPage() {
  return (
    <>
      <PageHero eyebrow="The app" title="Your membership, in your pocket.">
        The treatwish. app for iPhone and Android is where you’ll use your benefits day to day. It’s on its way.
      </PageHero>
      <section className="band">
        <div className="wrap grid items-center gap-10 lg:grid-cols-2">
          <ul className="grid gap-5 text-muted">
            <li><b className="block text-ink">Your digital member card</b>Always with you, no plastic needed.</li>
            <li><b className="block text-ink">Benefits near you</b>Find offers for the places you shop, eat and travel.</li>
            <li><b className="block text-ink">Gift cards and cashback</b>See what you’ve saved and what’s coming back to you.</li>
            <li><b className="block text-ink">One account</b>Sign in with the same details you use on the website.</li>
          </ul>
          <MemberCardStage label="The treatwish. digital member card" />
        </div>
      </section>
      <CtaBand body="Join the waiting list and we’ll tell you when the app is ready to download." />
    </>
  );
}
