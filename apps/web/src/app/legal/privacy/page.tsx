import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";
import { company } from "@/lib/brand";

export const metadata: Metadata = { title: "Privacy Policy" };

// Legal review required before launch. Update the processor list when hosting, database and email providers are chosen.
export default function Privacy() {
  const mail = <a href={`mailto:${company.email}`}>{company.email}</a>;
  return (
    <LegalPage title="Privacy Policy" subtitle="Waiting list · Last updated 7 December 2026">
      <p>
        This policy explains how we handle your personal data when you join the treatwish. waiting list. We keep it short because, at this stage,
        we only collect what we need to tell you about our launch and to understand what you’d like from the club.
      </p>
      <h2>Who we are</h2>
      <p>
        treatwish. is a membership club preparing to launch in Great Britain. The data controller for the waiting list is {company.legalName},{" "}
        {company.address.join(", ")}.{" "}
        {company.companyNumber
          ? `${company.legalName} is registered in ${company.registeredIn}, company number ${company.companyNumber}.`
          : `${company.legalName} is being incorporated in ${company.registeredIn}; we’ll add our company number here once it’s registered.`}{" "}
        You can contact us about privacy at {mail}.
      </p>
      <h2>What we collect</h2>
      <table>
        <thead><tr><th>Data</th><th>Why</th></tr></thead>
        <tbody>
          <tr><td>Email address</td><td>To tell you when treatwish. launches and share launch updates.</td></tr>
          <tr><td>First name (optional)</td><td>To address you personally in our emails.</td></tr>
          <tr><td>Where you live</td><td>To check we’re planning for the right areas.</td></tr>
          <tr><td>Benefits you’re interested in, and your view on price (optional)</td><td>To decide which benefits and pricing to offer.</td></tr>
          <tr><td>Confirmation that you’re 18 or over</td><td>Membership will only be open to adults.</td></tr>
          <tr><td>Campaign source (for example, which advert you clicked)</td><td>To understand which channels bring people to the waiting list.</td></tr>
        </tbody>
      </table>
      <h2>Our lawful basis</h2>
      <p>
        We rely on your consent, which you give by ticking the box on the form, to email you about the launch. We use your survey answers and
        campaign source on the basis of our legitimate interest in planning the service. You can withdraw consent at any time.
      </p>
      <h2>Who we share it with</h2>
      <p>
        We don’t sell your data. We use a small number of service providers to run the waiting list, such as our website hosting, database and
        email providers, who process data only on our instructions. Some providers may store data outside the UK; where they do, we rely on
        appropriate safeguards such as the UK International Data Transfer Addendum or UK adequacy regulations.
      </p>
      <h2>How long we keep it</h2>
      <p>We keep your details until you unsubscribe or ask us to delete them, or for up to 24 months after we last contacted you, whichever comes first.</p>
      <h2>Your rights</h2>
      <p>
        Under UK data protection law you can ask to access, correct or delete your data, object to how we use it, or withdraw consent. Every email
        we send includes an unsubscribe link, or you can contact us at {mail}. If you’re unhappy with how we’ve handled your data, you can complain
        to the Information Commissioner’s Office at <a href="https://ico.org.uk">ico.org.uk</a>.
      </p>
      <h2>Cookies</h2>
      <p>This website doesn’t use advertising or tracking cookies. See our <a href="/legal/cookies">Cookie Policy</a>.</p>
      <h2>Changes</h2>
      <p>We’ll publish a full privacy policy for members before membership opens, and update this page whenever our practices change.</p>
    </LegalPage>
  );
}
