import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";
import { company } from "@/lib/brand";

export const metadata: Metadata = { title: "Terms" };

// Website terms only. Membership and prize draw terms must be written and legally reviewed before launch.
export default function Terms() {
  return (
    <LegalPage title="Terms" subtitle="Last updated 7 December 2026">
      <h2>Membership terms</h2>
      <p>
        Membership is not yet available. We’ll publish the full membership terms here, including price, billing, renewal and cancellation,
        before anyone is asked to sign up.
      </p>
      <h2>Prize draw terms</h2>
      <p>No prize draws are running. Each future draw will have its own published terms, including a free way to enter.</p>
      <h2>Using this website</h2>
      <p>
        This website is run by {company.legalName}, {company.address.slice(0, 3).join(", ")}. Information about planned benefits, prices and
        rewards describes what we intend to offer and may change before launch. Benefits and promotions are subject to confirmation.
      </p>
      <p>
        The treatwish. name, wordmark and website content belong to {company.legalName}. Please don’t copy them without our permission.
      </p>
      <p>
        Questions? Email us at <a href={`mailto:${company.email}`}>{company.email}</a>.
      </p>
    </LegalPage>
  );
}
