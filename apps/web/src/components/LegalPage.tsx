import type { ReactNode } from "react";

export function LegalPage({ title, subtitle, children }: { title: string; subtitle: string; children: ReactNode }) {
  return (
    <section className="band">
      <div className="wrap max-w-[820px]">
        <h1 className="text-[clamp(34px,6vw,46px)]">{title}</h1>
        <p className="mt-2 text-muted">{subtitle}</p>
        <div className="prose-legal mt-6">{children}</div>
      </div>
    </section>
  );
}
