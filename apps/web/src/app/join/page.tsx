import type { Metadata } from "next";
import { WaitlistForm } from "@/components/WaitlistForm";

export const metadata: Metadata = { title: "Join the waiting list", description: "Join the treatwish. waiting list. No payment, no commitment." };

export default function Join() {
  return (
    <section className="band bg-plum text-cream">
      <div className="wrap grid gap-9 lg:grid-cols-[.9fr_1.1fr] lg:items-start">
        <div className="lg:sticky lg:top-[110px]">
          <h1 className="text-cream">Be the first to know.</h1>
          <p className="lead mt-4 text-[#EAD7DF]">
            Join the waiting list and we’ll let you know when treatwish. opens. No payment, no commitment, and you can leave the list whenever you like.
          </p>
        </div>
        <WaitlistForm />
      </div>
    </section>
  );
}
