import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { formatGBP } from "@treatwish/core";
import { sandboxPay } from "@/lib/server/actions";
import { getSandbox } from "@/lib/server/payments";

export const metadata: Metadata = { title: "Test payment", robots: { index: false } };

/** Stand-in for a real processor's hosted payment page. Exists only in test mode. */
export default async function SandboxPay({ params }: { params: Promise<{ id: string }> }) {
  const sandbox = getSandbox();
  const { id } = await params;
  const c = sandbox?.getCheckout(id);
  const o = sandbox?.getOrderCheckout(id);
  if (!sandbox || (!c && !o)) notFound();
  return (
    <section className="band bg-[#EEF0F3] text-[#1d2330]">
      <div className="wrap grid max-w-[520px] gap-5">
        <p className="rounded-[10px] bg-[#1d2330] px-4 py-2 text-center text-sm font-semibold text-white">TEST PAYMENT PAGE · no real money moves</p>
        <div className="rounded-[16px] bg-white p-7 shadow-sm">
          <p className="text-sm text-[#5b6475]">Paying TREATWISH LTD</p>
          {c ? (
            <p className="mt-1 text-3xl font-bold">{formatGBP(c.plan.pricePence)}<span className="text-base font-medium"> / month</span></p>
          ) : (
            <>
              <p className="mt-1 text-3xl font-bold">{formatGBP(o!.amountPence)}</p>
              <p className="mt-1 text-sm">{o!.description}</p>
            </>
          )}
          <p className="mt-4 text-sm text-[#5b6475]">
            On the live site this is the payment provider’s own secure page, where the member enters their card. Here you choose what the
            provider answers.
          </p>
          <div className="mt-6 grid gap-3">
            <form action={sandboxPay}>
              <input type="hidden" name="checkoutId" value={id} />
              <input type="hidden" name="outcome" value="succeed" />
              <button className="min-h-12 w-full rounded-[10px] bg-[#1d2330] font-semibold text-white">Pay with test card ending 4242</button>
            </form>
            <form action={sandboxPay}>
              <input type="hidden" name="checkoutId" value={id} />
              <input type="hidden" name="outcome" value="decline" />
              <button className="min-h-12 w-full rounded-[10px] border border-[#c5cad3] font-semibold">Simulate a declined card</button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
