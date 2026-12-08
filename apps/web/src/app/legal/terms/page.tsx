import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage } from "@/components/LegalPage";
import { PLAN_LIST, formatGBP } from "@treatwish/core";
import { company } from "@/lib/brand";

export const metadata: Metadata = { title: "Membership Terms" };

// DRAFT: structure and plain-English summary only. Must be reviewed by a solicitor (Consumer Rights Act 2015,
// Consumer Contracts Regulations 2013, DMCC Act 2024 subscription rules) before real payments are taken.
export default function Terms() {
  const mail = <a href={`mailto:${company.email}`}>{company.email}</a>;
  return (
    <LegalPage title="Membership Terms" subtitle="Version draft-2026-12-07">
      <h2>1. Who we are</h2>
      <p>
        treatwish. is run by {company.legalName}, {company.address.join(", ")}
        {company.companyNumber ? `, a company registered in ${company.registeredIn} with number ${company.companyNumber}` : ""}. Contact us at {mail}.
      </p>
      <h2>2. Who can join</h2>
      <p>You must be 18 or over and live in England, Scotland or Wales. One membership per person.</p>
      <h2>3. Price and payment</h2>
      <p>
        A treatwish. account is free. Paid memberships cost, per month including VAT:{" "}
        {PLAN_LIST.map((p) => `${p.name} ${formatGBP(p.pricePence)}`).join(", ")}. We take the first payment when you join and then on the same day each month, using
        the card you gave our payment provider. We’ll tell you at least 30 days in advance if the price changes, and you can cancel before it does.
      </p>
      <h2>3a. Tickets included in Plus and Premium</h2>
      <p>
        While your membership is active, Plus adds 1 ticket and Premium adds 3 tickets to every weekly draw, and Premium adds 2 tickets each paid
        month to the big draw that closes next. Included tickets are entered under the Prize Draw Terms, have the same chance as any other entry,
        can’t be exchanged for cash and end when your membership ends.
      </p>
      <h2>4. Your benefits</h2>
      <p>
        Your membership gives you access to the benefits shown in your account and the treatwish. app. Offers come from partner businesses and
        each may have its own conditions. Benefits can change over time; we’ll keep the overall value of membership fair and tell you about
        significant changes.
      </p>
      <h2>5. Your right to cancel within 14 days</h2>
      <p>
        You can cancel within 14 days of joining for any reason. If you’ve asked us to start your membership straight away and you’ve used it in
        that time, we may deduct a fair amount for the days you’ve had.
      </p>
      <h2>6. Cancelling at any time</h2>
      <p>
        You can cancel online at any time from <Link href="/account">My account</Link>. Your membership then stays active until the end of the
        month you’ve paid for, and no further payments are taken.
      </p>
      <h2>7. If a payment fails</h2>
      <p>We’ll let you know and try again. If we can’t take payment, your benefits may be paused until it’s sorted out.</p>
      <h2>8. Prize draws</h2>
      <p>Prize draws are run under their own terms, published with each draw, and always include a free way to enter.</p>
      <h2>9. Ending your membership</h2>
      <p>We may end a membership that is misused, for example through fraud or resale of benefits, and will tell you why.</p>
      <h2>10. Complaints and the law</h2>
      <p>
        Please contact us at {mail} first and we’ll do our best to help. These terms are governed by the law of England and Wales; if you live in
        Scotland you can also bring proceedings there. Nothing in these terms affects your statutory rights.
      </p>
    </LegalPage>
  );
}
