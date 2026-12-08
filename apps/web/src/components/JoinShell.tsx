import type { ReactNode } from "react";
import { Star } from "./icons";

const STEPS = ["Free account", "Your plan", "Payment", "Welcome"];

/** Two-column frame for the join flow: plum summary panel + form card. Stacks on phones. */
export function JoinShell({ step, title, intro, aside, children }: { step: number; title: string; intro?: ReactNode; aside: ReactNode; children: ReactNode }) {
  return (
    <section className="band bg-soft">
      <div className="wrap grid gap-8 lg:grid-cols-[.9fr_1.1fr] lg:items-start">
        <div className="lg:sticky lg:top-[110px]">
          <ol className="mb-6 flex flex-wrap gap-x-5 gap-y-2 text-sm font-semibold" aria-label="Progress">
            {STEPS.map((s, i) => (
              <li key={s} aria-current={i + 1 === step ? "step" : undefined} className={i + 1 === step ? "text-accent" : "text-muted"}>
                <span className={`mr-2 inline-grid size-6 place-items-center rounded-full text-xs ${i + 1 <= step ? "bg-accent text-button-ink" : "border border-line"}`}>{i + 1}</span>
                {s}
              </li>
            ))}
          </ol>
          <h1 className="text-[clamp(34px,5.5vw,52px)]">{title}</h1>
          {intro && <div className="lead mt-4">{intro}</div>}
          <div className="mt-8 hidden lg:block">{aside}</div>
        </div>
        <div className="rounded-panel bg-panel p-[clamp(22px,4vw,40px)] shadow-[0_30px_60px_-30px_rgba(58,8,55,.35)]">{children}</div>
        <div className="lg:hidden">{aside}</div>
      </div>
    </section>
  );
}

export function OrderSummary({ price, lines, name = "treatwish. Membership", per = "/month" }: { price: string; lines: string[]; name?: string; per?: string }) {
  return (
    <div className="arc rounded-panel bg-plum p-7 text-cream">
      <p className="text-sm font-semibold text-peach">{name}</p>
      <p className="mt-2 font-serif text-5xl font-bold">{price}<span className="ml-1 font-sans text-base font-medium">{per}</span></p>
      <ul className="relative z-[1] mt-5 grid gap-2.5 text-[15px]">
        {lines.map((l) => (
          <li key={l} className="flex items-start gap-3"><Star className="mt-[5px] size-3.5 flex-none fill-gold" />{l}</li>
        ))}
      </ul>
    </div>
  );
}
