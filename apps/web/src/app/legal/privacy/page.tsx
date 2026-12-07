import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";
import { company } from "@/lib/brand";

export const metadata: Metadata = { title: "Privacy Policy" };

// DRAFT for legal review. Name the actual processors (hosting, database, email, payment provider) once chosen.
export default function Privacy() {
  const mail = <a href={`mailto:${company.email}`}>{company.email}</a>;
  return (
    <LegalPage title="Privacy Policy" subtitle="Last updated 7 December 2026">
      <p>This policy explains how {company.legalName} (“treatwish.”, “we”) uses your personal data when you visit our website, join and use your membership.</p>
      <h2>Who we are</h2>
      <p>
        The data controller is {company.legalName}, {company.address.join(", ")}.{" "}
        {company.companyNumber ? `Company number ${company.companyNumber}.` : ""} Contact us about privacy at {mail}.
      </p>
      <h2>What we collect and why</h2>
      <table>
        <thead><tr><th>Data</th><th>Why</th><th>Lawful basis</th></tr></thead>
        <tbody>
          <tr><td>Name, email, password (stored only as a secure hash)</td><td>To create and secure your account</td><td>Contract</td></tr>
          <tr><td>Date of birth, nation of residence</td><td>To check you’re eligible (18+, Great Britain)</td><td>Contract, legal obligation</td></tr>
          <tr><td>Membership and payment history (amounts, dates, status)</td><td>To run your membership, keep accounts and handle VAT</td><td>Contract, legal obligation</td></tr>
          <tr><td>Card details</td><td>Entered on our payment provider’s secure page; we never see or store your full card number</td><td>Contract</td></tr>
          <tr><td>Marketing preference</td><td>To send news and offers, only if you agree</td><td>Consent</td></tr>
          <tr><td>Basic technical data (for example, IP address in server logs)</td><td>To keep the site secure and working</td><td>Legitimate interests</td></tr>
        </tbody>
      </table>
      <h2>Who we share it with</h2>
      <p>
        We don’t sell your data. We use service providers who process it only on our instructions: our payment provider, website hosting,
        database and email providers. Benefit partners only receive what is needed to give you an offer you choose to use. Where data is stored
        outside the UK we rely on appropriate safeguards such as UK adequacy regulations or the UK International Data Transfer Addendum.
      </p>
      <h2>How long we keep it</h2>
      <p>Account data for as long as you’re a member and up to 2 years after; payment and accounting records for 6 years, as the law requires.</p>
      <h2>Your rights</h2>
      <p>
        You can ask to access, correct, delete or move your data, object to how we use it, or withdraw consent at any time. Contact us at {mail}.
        You can also complain to the Information Commissioner’s Office at <a href="https://ico.org.uk">ico.org.uk</a>.
      </p>
      <h2>Cookies</h2>
      <p>We only use cookies that are needed to keep you signed in. See our <a href="/legal/cookies">Cookie Policy</a>.</p>
    </LegalPage>
  );
}
