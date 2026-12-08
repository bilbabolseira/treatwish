import Link from "next/link";
import { Star } from "./icons";

/** treatwish. wordmark. Rendered as text until the official vector file is supplied. */
export function Wordmark({ className = "" }: { className?: string }) {
  return (
    <span className={`logo ${className}`}>
      <Star />
      treatwish<span className="dot">.</span>
    </span>
  );
}

export function LogoLink({ className = "text-[28px]" }: { className?: string }) {
  return (
    <Link href="/" aria-label="treatwish. home" className={`logo ${className}`}>
      <Star />
      treatwish<span className="dot">.</span>
    </Link>
  );
}
