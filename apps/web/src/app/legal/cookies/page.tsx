import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";
import { company } from "@/lib/brand";

export const metadata: Metadata = { title: "Cookie Policy" };

export default function Cookies() {
  return (
    <LegalPage title="Cookie Policy" subtitle="Last updated 7 December 2026">
      <p>Cookies are small files a website stores on your device. We keep them to a minimum.</p>
      <table>
        <thead><tr><th>Cookie</th><th>Purpose</th><th>Lasts</th></tr></thead>
        <tbody>
          <tr><td>tw_session</td><td>Keeps you signed in to your account. Strictly necessary, so it doesn’t need your consent.</td><td>30 days, or until you log out</td></tr>
        </tbody>
      </table>
      <p>We don’t use advertising or analytics cookies. If that changes, we’ll ask for your permission first and update this page.</p>
      <p>Questions? Email us at <a href={`mailto:${company.email}`}>{company.email}</a>.</p>
    </LegalPage>
  );
}
