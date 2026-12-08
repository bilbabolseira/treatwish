import type { Metadata, Viewport } from "next";
import "@fontsource-variable/montserrat";
import "@fontsource-variable/playfair-display";
import "@fontsource-variable/playfair-display/wght-italic.css";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { siteUrl, testMode } from "@/lib/config";
import { currentMember } from "@/lib/server/auth";

const description =
  "treatwish. is a membership club for Great Britain: everyday savings, gift cards, cashback and life-changing prize draws. Join free; memberships from £11.90 a month.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: "treatwish. | Everyday benefits. Extraordinary rewards.", template: "%s | treatwish." },
  description,
  openGraph: { type: "website", locale: "en_GB", siteName: "treatwish.", description },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#5B0D57" },
    { media: "(prefers-color-scheme: dark)", color: "#1C0A1B" },
  ],
  width: "device-width",
  initialScale: 1,
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const signedIn = Boolean(await currentMember().catch(() => null));
  return (
    <html lang="en-GB">
      <body>
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-full focus:bg-plum focus:px-5 focus:py-3 focus:text-cream">
          Skip to content
        </a>
        {testMode && (
          <p className="bg-charcoal px-4 py-2 text-center text-[13px] font-medium text-cream">
            Test mode: no real payments are taken and the draws shown are examples.
          </p>
        )}
        <Header signedIn={signedIn} />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
