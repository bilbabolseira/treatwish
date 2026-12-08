import "server-only";
import { drawState, hasAccess, planFor, type Draw } from "@treatwish/core";
import { listDraws } from "@/content/draws";
import { getStore, type Entry, type Member } from "./store";

/** A person's entries in one draw, split by how they got them. */
export async function holdings(memberId: string, drawSlug: string) {
  const list = await getStore().listEntries({ memberId, drawSlug });
  const count = (s: Entry["source"][]) => list.filter((e) => s.includes(e.source)).length;
  return { total: list.length, paid: count(["paid"]), free: count(["free", "postal"]), plan: count(["plan"]) };
}

/**
 * Tickets included in a membership. Weekly: the plan's tickets go into every open weekly draw while the
 * membership is active (safe to call often: only tops up what's missing). Big draw tickets are granted
 * per paid month by grantMonthlyBigDrawTickets.
 */
export async function ensurePlanEntries(m: Member, now = new Date()) {
  if (!hasAccess(m.membership, now)) return;
  const plan = planFor(m.membership.planId);
  if (plan.weeklyDrawTickets === 0) return;
  const store = getStore();
  for (const d of listDraws().filter((x) => x.kind === "weekly")) {
    if (drawState(d, await store.countEntries(d.slug), now) !== "open") continue;
    const missing = plan.weeklyDrawTickets - (await holdings(m.id, d.slug)).plan;
    if (missing > 0) await store.addEntries(d.slug, m.id, missing, "plan");
  }
}

/** The big draw that closes soonest gets this month's included tickets. */
export function currentBigDraw(now = new Date()): Draw | null {
  const open = listDraws().filter((d) => d.kind === "big" && new Date(d.opensAt) <= now && new Date(d.closesAt) > now);
  return open.sort((a, b) => a.closesAt.localeCompare(b.closesAt))[0] ?? null;
}

export async function grantMonthlyBigDrawTickets(m: Member, now = new Date()) {
  const plan = planFor(m.membership.planId);
  const d = currentBigDraw(now);
  if (!d || plan.bigDrawTicketsPerMonth === 0) return;
  await getStore().addEntries(d.slug, m.id, plan.bigDrawTicketsPerMonth, "plan");
}
