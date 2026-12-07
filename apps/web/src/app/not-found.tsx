import Link from "next/link";
import { Star } from "@/components/icons";

export default function NotFound() {
  return (
    <section className="band">
      <div className="wrap grid justify-items-start gap-5">
        <Star className="size-10 fill-gold" />
        <h1>We couldn’t find that page.</h1>
        <p className="lead">It may have moved, or the link might be wrong.</p>
        <Link href="/" className="btn">Back to the home page</Link>
      </div>
    </section>
  );
}
