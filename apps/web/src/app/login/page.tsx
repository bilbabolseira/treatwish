import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { LogInForm } from "@/components/forms";
import { currentMember } from "@/lib/server/auth";

export const metadata: Metadata = { title: "Log in", robots: { index: false } };

export default async function Login({ searchParams }: { searchParams: Promise<{ next?: string }> }) {
  if (await currentMember()) redirect("/account");
  const { next } = await searchParams;
  return (
    <section className="band bg-soft">
      <div className="wrap grid max-w-[520px] gap-6">
        <h1 className="text-[clamp(34px,5.5vw,48px)]">Welcome back.</h1>
        <div className="rounded-panel bg-panel p-[clamp(22px,4vw,40px)] shadow-[0_30px_60px_-30px_rgba(58,8,55,.35)]">
          <LogInForm next={next} />
        </div>
      </div>
    </section>
  );
}
