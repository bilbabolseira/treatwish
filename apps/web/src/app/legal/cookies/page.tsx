import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";
import { company } from "@/lib/brand";

export const metadata: Metadata = { title: "Cookie Policy" };

export default function Cookies() {
  return (
    <LegalPage title="Cookie Policy" subtitle="Last updated 7 December 2026">
      <p>
        Cookies are small files a website stores on your device. Right now, this website doesn’t set any advertising, analytics or tracking
        cookies, and our fonts are served from our own website rather than a third party.
      </p>
      <p>
        Your browser may store a small amount of information in session storage to remember which advert or link brought you here, so we can
        measure which channels work. It is cleared when you close the tab.
      </p>
      <h2>If this changes</h2>
      <p>
        When membership opens, we’ll need strictly necessary cookies to keep you signed in. If we ever want to use analytics or advertising
        cookies, we’ll ask for your permission first and update this page.
      </p>
      <h2>Questions</h2>
      <p>Email us at <a href={`mailto:${company.email}`}>{company.email}</a>.</p>
    </LegalPage>
  );
}
