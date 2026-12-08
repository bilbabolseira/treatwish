import Link from "next/link";
import { company, slogan } from "@/lib/brand";
import { testMode } from "@/lib/config";
import { LogoLink } from "./Logo";

const columns = [
  { title: "The club", links: [["How it works", "/how-it-works"], ["Benefits", "/benefits"], ["Membership", "/membership"], ["Rewards", "/rewards"], ["The app", "/app"]] },
  { title: "Company", links: [["About us", "/about"], ["Contact", "/contact"], ["FAQs", "/faq"], ["My account", "/account"]] },
  { title: "Legal", links: [["Membership Terms", "/legal/terms"], ["Prize Draw Terms", "/legal/draw-terms"], ["Privacy Policy", "/legal/privacy"], ["Cookie Policy", "/legal/cookies"]] },
] as const;

export function Footer() {
  return (
    <footer className="border-t border-line pt-12 pb-10 text-sm text-muted">
      <div className="wrap grid gap-10 md:grid-cols-[1.3fr_2fr]">
        <div className="grid content-start gap-4">
          <LogoLink />
          <p className="font-serif text-lg italic text-accent">{slogan}</p>
          <p>
            Questions? Email us at <a href={`mailto:${company.email}`}>{company.email}</a>
          </p>
        </div>
        <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
          {columns.map((col) => (
            <nav key={col.title} aria-label={col.title} className="grid content-start gap-3">
              <p className="text-xs font-semibold tracking-[.18em] text-accent uppercase">{col.title}</p>
              {col.links.map(([label, href]) => (
                <Link key={href} href={href} className="font-medium text-ink no-underline hover:underline">
                  {label}
                </Link>
              ))}
            </nav>
          ))}
        </div>
        <div className="grid gap-3 border-t border-line pt-6 md:col-span-2">
          {testMode && (
            <p>
              This site is running in test mode: payments use a test processor and no money is taken. Draws shown are examples for testing; no real draw is open.
            </p>
          )}
          <p>
            © {new Date().getFullYear()} {company.legalName}
            {company.companyNumber ? `, registered in ${company.registeredIn}, company number ${company.companyNumber}` : ""} ·{" "}
            {company.address.slice(0, 3).join(", ")}
          </p>
        </div>
      </div>
    </footer>
  );
}
