"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { nav, primaryCta } from "@/lib/config";
import { LogoLink } from "./Logo";

export function Header({ signedIn = false }: { signedIn?: boolean }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header
      className={`sticky top-0 z-30 border-b backdrop-blur-md transition-colors ${
        scrolled || open ? "border-line" : "border-transparent"
      } bg-[color-mix(in_srgb,var(--c-bg)_90%,transparent)]`}
    >
      <div className="wrap flex h-[68px] items-center justify-between gap-4">
        <LogoLink />
        <nav aria-label="Main" className="hidden items-center gap-7 lg:flex">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={pathname === item.href ? "page" : undefined}
              className="text-[15px] font-medium text-ink no-underline hover:text-accent aria-[current=page]:text-accent aria-[current=page]:underline aria-[current=page]:decoration-gold aria-[current=page]:decoration-2 aria-[current=page]:underline-offset-8"
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <Link href={signedIn ? "/account" : "/login"} className="hidden px-3 text-[15px] font-semibold text-accent no-underline hover:underline sm:inline">
            {signedIn ? "My account" : "Log in"}
          </Link>
          {!signedIn && (
            <Link href={primaryCta.href} className="btn hidden min-h-11 px-[18px] text-sm sm:inline-flex">
              {primaryCta.label}
            </Link>
          )}
          <button
            type="button"
            className="grid size-11 place-items-center rounded-full text-accent lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            <svg viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" aria-hidden="true">
              {open ? <path d="M6 6l12 12M18 6 6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
            </svg>
          </button>
        </div>
      </div>
      <div
        id="mobile-menu"
        hidden={!open}
        className="h-[calc(100dvh-68px)] overflow-y-auto border-t border-line bg-bg lg:hidden"
      >
        <nav aria-label="Mobile" className="wrap flex flex-col py-4">
          {[{ href: "/", label: "Home" }, ...nav, { href: "/about", label: "About us" }, { href: "/contact", label: "Contact" }, signedIn ? { href: "/account", label: "My account" } : { href: "/login", label: "Log in" }].map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={pathname === item.href ? "page" : undefined}
              className="border-b border-line py-4 font-serif text-2xl font-semibold text-accent no-underline"
            >
              {item.label}
            </Link>
          ))}
          {!signedIn && (
            <Link href={primaryCta.href} className="btn mt-6 w-full">
              {primaryCta.label}
            </Link>
          )}
        </nav>
      </div>
    </header>
  );
}
