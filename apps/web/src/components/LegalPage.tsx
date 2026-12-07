import type { ReactNode } from "react";
import { testMode } from "@/lib/config";

export function LegalPage({ title, subtitle, children }: { title: string; subtitle: string; children: ReactNode }) {
  return (
    <section className="band">
      <div className="wrap max-w-[820px]">
        <h1 className="text-[clamp(34px,6vw,46px)]">{title}</h1>
        <p className="mt-2 text-muted">{subtitle}</p>
        {testMode && (
          <p className="mt-6 rounded-[14px] border border-gold bg-soft px-4 py-3 text-sm">
            Draft for legal review. This text must be checked by a solicitor before treatwish. takes real payments.
          </p>
        )}
        <div className="prose-legal mt-6">{children}</div>
      </div>
    </section>
  );
}
