"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { TERMS_VERSION, checkFreeEntry, checkTicketPurchase, formatGBP, hasAccess, isPlanId, logInSchema, planFor, signUpSchema } from "@treatwish/core";
import { drawsOpen, findDraw } from "@/content/draws";
import { siteUrl } from "../config";
import { currentMember, endSession, getDummyHash, hashPassword, startSession, verifyPassword } from "./auth";
import { getProvider, getSandbox, handleOrderEvents, handlePaymentEvents } from "./payments";
import { EmailTakenError, getStore } from "./store";
import { holdings } from "./entries";

/** values: what the person typed (never passwords), so the form can refill after an error. */
export type FormState = { error?: string; field?: string; values?: Record<string, string> } | undefined;

const str = (f: FormData, k: string) => String(f.get(k) ?? "");

export async function signUp(_: FormState, f: FormData): Promise<FormState> {
  const parsed = signUpSchema.safeParse({
    firstName: str(f, "firstName"),
    lastName: str(f, "lastName"),
    email: str(f, "email"),
    password: str(f, "password"),
    dateOfBirth: str(f, "dateOfBirth"),
    nation: str(f, "nation"),
    phone: str(f, "phone"),
    marketingEmail: f.get("marketingEmail") === "yes",
    marketingSms: f.get("marketingSms") === "yes",
  });
  const values = Object.fromEntries(["firstName", "lastName", "email", "phone", "dateOfBirth", "nation", "marketingEmail", "marketingSms"].map((k) => [k, str(f, k)]));
  if (!parsed.success) {
    const i = parsed.error.issues[0];
    return { error: i?.message ?? "Please check the form.", field: String(i?.path[0] ?? ""), values };
  }
  const { password, ...rest } = parsed.data;
  try {
    const consent = rest.marketingEmail || rest.marketingSms ? new Date().toISOString() : null;
    const m = await getStore().createMember({ ...rest, marketingConsentAt: consent, passwordHash: await hashPassword(password) });
    await startSession(m.id);
  } catch (e) {
    if (e instanceof EmailTakenError) return { error: "There’s already an account with this email. Please log in instead.", field: "email", values };
    throw e;
  }
  // Coming from a draw: back to it. Chose a plan first: straight to payment. Otherwise: choose a plan (or stay free).
  const next = str(f, "next");
  const plan = str(f, "plan");
  if (next.startsWith("/") && !next.startsWith("//")) redirect(next);
  redirect(isPlanId(plan) ? `/join/checkout?plan=${plan}` : "/join/plans");
}

export async function logIn(_: FormState, f: FormData): Promise<FormState> {
  const parsed = logInSchema.safeParse({ email: str(f, "email"), password: str(f, "password") });
  const values = { email: str(f, "email") };
  if (!parsed.success) return { error: parsed.error.issues[0]?.message, values };
  const m = await getStore().findMemberByEmail(parsed.data.email);
  const ok = await verifyPassword(parsed.data.password, m?.passwordHash ?? (await getDummyHash()));
  if (!m || !ok) return { error: "That email and password don’t match. Please try again.", values };
  await startSession(m.id);
  const next = str(f, "next");
  redirect(next.startsWith("/") && !next.startsWith("//") ? next : "/account");
}

export async function logOut() {
  await endSession();
  redirect("/");
}

export async function startCheckout(_: FormState, f: FormData): Promise<FormState> {
  const m = await currentMember();
  const planId = str(f, "plan");
  if (!m) redirect(`/login?next=/join/checkout?plan=${planId}`);
  if (hasAccess(m.membership)) redirect("/account");
  if (!isPlanId(planId)) redirect("/join/plans");
  const plan = planFor(planId);
  if (f.get("terms") !== "yes") return { error: "Please confirm you’ve read and agree to the membership terms.", field: "terms" };
  // A new checkout starts a new subscription; stop any old one so it can't renew alongside it.
  if (m.membership.providerSubscriptionId) await getProvider().cancelSubscription(m.membership.providerSubscriptionId);
  await getStore().updateMember(m.id, {
    termsVersion: TERMS_VERSION,
    membership: { ...m.membership, planId: plan.id, status: "pending", providerSubscriptionId: null, cancelAtPeriodEnd: false },
  });
  const { redirectUrl } = await getProvider().startCheckout({ memberId: m.id, email: m.email, plan, returnUrl: `${siteUrl}/join/welcome` });
  redirect(redirectUrl);
}

export async function cancelMembership() {
  const m = await currentMember();
  if (!m) redirect("/login?next=/account");
  const sub = m.membership.providerSubscriptionId;
  if (sub && !m.membership.cancelAtPeriodEnd) {
    await getProvider().cancelSubscription(sub);
    await getStore().updateMember(m.id, { membership: { ...m.membership, cancelAtPeriodEnd: true } });
  }
  redirect("/account?cancelled=1");
}

/** Prize draw tickets: checks the draw, the person's limit and the skill answer, then sends them to the payment page. */
export async function buyTickets(_: FormState, f: FormData): Promise<FormState> {
  const slug = str(f, "draw");
  const d = drawsOpen ? findDraw(slug) : null;
  if (!d) return { error: "This draw isn’t available." };
  const values = { quantity: str(f, "quantity"), answer: str(f, "answer"), confirm: str(f, "confirm") };
  const m = await currentMember();
  if (!m) redirect(`/join?next=/rewards/${slug}`);
  if (!values.answer) return { error: "Please answer the question to enter.", field: "answer", values };
  if (f.get("confirm") !== "yes") return { error: "Please confirm you’re eligible and accept the draw terms.", field: "confirm", values };
  const store = getStore();
  // TODO(database): reserve entries when the order is created so two checkouts can't pass the cap together.
  const sold = await store.countEntries(slug);
  const held = await holdings(m.id, slug);
  const qty = Number(values.quantity);
  const check = checkTicketPurchase(d, qty, sold, held.paid, values.answer);
  if (!check.ok) return { error: check.error, field: check.error.includes("answer") ? "answer" : "quantity", values };
  const order = await store.createOrder({ memberId: m.id, drawSlug: slug, quantity: qty, amountPence: check.totalPence });
  const { redirectUrl } = await getProvider().startOneOffCheckout({
    memberId: m.id,
    email: m.email,
    orderId: order.id,
    amountPence: check.totalPence,
    description: `${qty} ticket${qty === 1 ? "" : "s"} · ${d.title} (${formatGBP(d.ticketPricePence)} each, VAT included)`,
    returnUrl: `${siteUrl}/rewards/${slug}/confirmed?order=${order.id}`,
  });
  redirect(redirectUrl);
}

/** One free entry per person per draw, online. Same chance as a paid ticket; the postal route stays open too. */
export async function claimFreeEntry(_: FormState, f: FormData): Promise<FormState> {
  const slug = str(f, "draw");
  const d = drawsOpen ? findDraw(slug) : null;
  if (!d) return { error: "This draw isn’t available." };
  const values = { answer: str(f, "answer"), confirm: str(f, "confirm") };
  const m = await currentMember();
  if (!m) redirect(`/join?next=/rewards/${slug}%23free-entry`);
  if (!values.answer) return { error: "Please answer the question to enter.", field: "answer", values };
  if (values.confirm !== "yes") return { error: "Please confirm you’re eligible and accept the draw terms.", field: "confirm", values };
  const store = getStore();
  const check = checkFreeEntry(d, await store.countEntries(slug), (await holdings(m.id, slug)).free, values.answer);
  if (!check.ok) return { error: check.error, field: check.error.includes("answer") ? "answer" : undefined, values };
  await store.addEntries(slug, m.id, 1, "free");
  redirect(`/rewards/${slug}/confirmed?free=1`);
}

/* ---------- Test mode only: the sandbox processor's payment page and tools ---------- */

export async function sandboxPay(f: FormData) {
  const sandbox = getSandbox();
  if (!sandbox) redirect("/");
  const id = str(f, "checkoutId");
  const outcome = str(f, "outcome") === "decline" ? "decline" : "succeed";
  if (sandbox.getOrderCheckout(id)) {
    const { events, returnUrl, orderId } = sandbox.completeOrder(id, outcome);
    await handleOrderEvents(events);
    const order = await getStore().getOrder(orderId);
    const back = new URL(returnUrl);
    redirect(outcome === "decline" ? `/rewards/${order?.drawSlug ?? ""}?declined=1` : back.pathname + back.search);
  }
  const planId = sandbox.getCheckout(id)?.plan.id ?? "essential";
  const { events, returnUrl } = sandbox.complete(id, outcome);
  await handlePaymentEvents(events);
  redirect(outcome === "decline" ? `/join/checkout?plan=${planId}&declined=1` : new URL(returnUrl).pathname);
}

export async function sandboxRenew(f: FormData) {
  const sandbox = getSandbox();
  const m = await currentMember();
  if (!sandbox || !m?.membership.providerSubscriptionId) redirect("/account");
  const outcome = str(f, "outcome") === "decline" ? "decline" : "succeed";
  await handlePaymentEvents(sandbox.simulateRenewal(m.membership.providerSubscriptionId, outcome));
  revalidatePath("/account");
  redirect("/account");
}
