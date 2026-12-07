import { NextResponse } from "next/server";
import { waitlistSchema } from "@treatwish/core";
import { getWaitlistStore } from "@/lib/waitlist-store";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request." }, { status: 400 });
  }

  // Honeypot: real people never fill this hidden field. Pretend success for bots.
  if (body && typeof body === "object" && "company" in body && (body as { company?: unknown }).company) {
    return NextResponse.json({ ok: true });
  }

  const parsed = waitlistSchema.safeParse(body);
  if (!parsed.success) {
    const first = parsed.error.issues[0];
    return NextResponse.json(
      { ok: false, error: first?.message ?? "Please check the form and try again.", field: first?.path[0] },
      { status: 422 },
    );
  }

  const store = getWaitlistStore();
  if (!store) {
    return NextResponse.json({ ok: false, error: "Sign-ups are paused for a moment. Please try again later." }, { status: 503 });
  }

  // Same response whether or not the email was already on the list, so the form can't be used to look people up.
  await store.add(parsed.data);
  return NextResponse.json({ ok: true });
}
