"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { DEFAULT_PLAN, TERMS_VERSION, hasAccess, logInSchema, signUpSchema } from "@treatwish/core";
import { siteUrl } from "../config";
import { currentMember, endSession, getDummyHash, hashPassword, startSession, verifyPassword } from "./auth";
import { getProvider, getSandbox, handlePaymentEvents } from "./payments";
import { EmailTakenError, getStore } from "./store";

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
    marketing: f.get("marketing") === "yes",
  });
  const values = Object.fromEntries(["firstName", "lastName", "email", "dateOfBirth", "nation"].map((k) => [k, str(f, k)]));
  if (!parsed.success) {
    const i = parsed.error.issues[0];
    return { error: i?.message ?? "Please check the form.", field: String(i?.path[0] ?? ""), values };
  }
  const { password, ...rest } = parsed.data;
  try {
    const m = await getStore().createMember({ ...rest, passwordHash: await hashPassword(password) });
    await startSession(m.id);
  } catch (e) {
    if (e instanceof EmailTakenError) return { error: "There’s already an account with this email. Please log in instead.", field: "email", values };
    throw e;
  }
  redirect("/join/checkout");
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
  if (!m) redirect("/login?next=/join/checkout");
  if (hasAccess(m.membership)) redirect("/account");
  if (f.get("terms") !== "yes") return { error: "Please confirm you’ve read and agree to the membership terms.", field: "terms" };
  // A new checkout starts a new subscription; stop any old one so it can't renew alongside it.
  if (m.membership.providerSubscriptionId) await getProvider().cancelSubscription(m.membership.providerSubscriptionId);
  await getStore().updateMember(m.id, {
    termsVersion: TERMS_VERSION,
    membership: { ...m.membership, status: "pending", providerSubscriptionId: null, cancelAtPeriodEnd: false },
  });
  const { redirectUrl } = await getProvider().startCheckout({ memberId: m.id, email: m.email, plan: DEFAULT_PLAN, returnUrl: `${siteUrl}/join/welcome` });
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

/* ---------- Test mode only: the sandbox processor's payment page and tools ---------- */

export async function sandboxPay(f: FormData) {
  const sandbox = getSandbox();
  if (!sandbox) redirect("/");
  const id = str(f, "checkoutId");
  const outcome = str(f, "outcome") === "decline" ? "decline" : "succeed";
  const { events, returnUrl } = sandbox.complete(id, outcome);
  await handlePaymentEvents(events);
  redirect(outcome === "decline" ? "/join/checkout?declined=1" : new URL(returnUrl).pathname);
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
