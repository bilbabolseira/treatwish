import type { Metadata, Viewport } from "next";
import "@fontsource-variable/montserrat";
import "@fontsource-variable/playfair-display";
import "@fontsource-variable/playfair-display/wght-italic.css";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { siteUrl } from "@/lib/config";

const description =
  "treatwish. is a membership club coming soon to Great Britain. Everyday benefits. Extraordinary rewards.";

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

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-GB">
      <body>
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-full focus:bg-plum focus:px-5 focus:py-3 focus:text-cream">
          Skip to content
        </a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
