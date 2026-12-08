"use client";

import Link from "next/link";
import { useActionState } from "react";
import { ELIGIBLE_NATIONS, MIN_PASSWORD } from "@treatwish/core";
import { logIn, signUp, startCheckout, type FormState } from "@/lib/server/actions";

const label = "mb-2 block text-[15px] font-semibold";

function ErrorLine({ state }: { state: FormState }) {
  return (
    <p className="min-h-[1em] text-sm font-medium text-error" role="alert" aria-live="polite">
      {state?.error}
    </p>
  );
}

const invalid = (state: FormState, name: string) => (state?.field === name ? true : undefined);

export function SignUpForm({ next, plan }: { next?: string; plan?: string }) {
  const [state, action, pending] = useActionState(signUp, undefined);
  return (
    <form action={action} className="grid gap-5" noValidate>
      <input type="hidden" name="next" value={next ?? ""} />
      <input type="hidden" name="plan" value={plan ?? ""} />
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="firstName" className={label}>First name</label>
          <input id="firstName" name="firstName" defaultValue={state?.values?.firstName} autoComplete="given-name" required className="field" aria-invalid={invalid(state, "firstName")} />
        </div>
        <div>
          <label htmlFor="lastName" className={label}>Last name</label>
          <input id="lastName" name="lastName" defaultValue={state?.values?.lastName} autoComplete="family-name" required className="field" aria-invalid={invalid(state, "lastName")} />
        </div>
      </div>
      <div>
        <label htmlFor="email" className={label}>Email address</label>
        <input id="email" name="email" defaultValue={state?.values?.email} type="email" inputMode="email" autoComplete="email" required className="field" aria-invalid={invalid(state, "email")} />
      </div>
      <div>
        <label htmlFor="phone" className={label}>Mobile number</label>
        <input id="phone" name="phone" defaultValue={state?.values?.phone} type="tel" inputMode="tel" autoComplete="tel" placeholder="07700 900123" required className="field" aria-describedby="phone-hint" aria-invalid={invalid(state, "phone")} />
        <p id="phone-hint" className="mt-2 text-[13px] text-muted">So we can reach you quickly if you win.</p>
      </div>
      <div>
        <label htmlFor="password" className={label}>Create a password</label>
        <input id="password" name="password" type="password" autoComplete="new-password" minLength={MIN_PASSWORD} required className="field" aria-describedby="pw-hint" aria-invalid={invalid(state, "password")} />
        <p id="pw-hint" className="mt-2 text-[13px] text-muted">At least {MIN_PASSWORD} characters.</p>
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="dateOfBirth" className={label}>Date of birth</label>
          <input id="dateOfBirth" name="dateOfBirth" defaultValue={state?.values?.dateOfBirth} type="date" autoComplete="bday" required className="field" aria-invalid={invalid(state, "dateOfBirth")} />
        </div>
        <div>
          <label htmlFor="nation" className={label}>Where do you live?</label>
          <select key={state?.values?.nation ?? ""} id="nation" name="nation" required defaultValue={state?.values?.nation ?? ""} className="field" aria-invalid={invalid(state, "nation")}>
            <option value="">Choose one</option>
            {ELIGIBLE_NATIONS.map((n) => <option key={n}>{n}</option>)}
          </select>
        </div>
      </div>
      <fieldset className="grid gap-3 rounded-[14px] bg-soft p-4">
        <legend className="sr-only">Marketing preferences</legend>
        <p className="text-sm font-semibold">Hear about new draws, winners and member offers? <span className="font-normal text-muted">(Optional)</span></p>
        <label className="flex items-start gap-3 text-sm">
          <input type="checkbox" name="marketingEmail" value="yes" defaultChecked={state?.values?.marketingEmail === "yes"} className="mt-px size-[22px] flex-none accent-plum" />
          <span>Yes, by email</span>
        </label>
        <label className="flex items-start gap-3 text-sm">
          <input type="checkbox" name="marketingSms" value="yes" defaultChecked={state?.values?.marketingSms === "yes"} className="mt-px size-[22px] flex-none accent-plum" />
          <span>Yes, by text message or WhatsApp</span>
        </label>
        <p className="text-[13px] text-muted">You can change your mind at any time. See our <Link href="/legal/privacy">Privacy Policy</Link>.</p>
      </fieldset>
      <ErrorLine state={state} />
      <button className="btn min-h-14 w-full text-base" type="submit" disabled={pending}>
        {pending ? "Creating your account…" : "Create my free account"}
      </button>
      <p className="m-0 text-center text-sm text-muted">
        Already have an account? <Link href={next ? `/login?next=${encodeURIComponent(next)}` : "/login"}>Log in</Link>
      </p>
    </form>
  );
}

export function LogInForm({ next }: { next?: string }) {
  const [state, action, pending] = useActionState(logIn, undefined);
  return (
    <form action={action} className="grid gap-5" noValidate>
      <input type="hidden" name="next" value={next ?? ""} />
      <div>
        <label htmlFor="email" className={label}>Email address</label>
        <input id="email" name="email" defaultValue={state?.values?.email} type="email" inputMode="email" autoComplete="email" required className="field" />
      </div>
      <div>
        <label htmlFor="password" className={label}>Password</label>
        <input id="password" name="password" type="password" autoComplete="current-password" required className="field" />
      </div>
      <ErrorLine state={state} />
      <button className="btn min-h-14 w-full text-base" type="submit" disabled={pending}>
        {pending ? "Logging in…" : "Log in"}
      </button>
      <p className="m-0 text-center text-sm text-muted">
        New to treatwish.? <Link href="/join">Join the club</Link>
      </p>
    </form>
  );
}

export function CheckoutForm({ price, plan }: { price: string; plan: string }) {
  const [state, action, pending] = useActionState(startCheckout, undefined);
  return (
    <form action={action} className="grid gap-5" noValidate>
      <input type="hidden" name="plan" value={plan} />
      <label className="flex items-start gap-3 text-sm">
        <input type="checkbox" name="terms" value="yes" required className="mt-px size-[22px] flex-none accent-plum" aria-invalid={invalid(state, "terms")} />
        <span>
          I’ve read and agree to the <Link href="/legal/terms" target="_blank">Membership Terms</Link> and{" "}
          <Link href="/legal/privacy" target="_blank">Privacy Policy</Link>. I understand my membership renews every month at {price} until I cancel,
          and I ask for it to start straight away.
        </span>
      </label>
      <ErrorLine state={state} />
      <button className="btn min-h-14 w-full text-base" type="submit" disabled={pending}>
        {pending ? "Opening secure payment…" : `Continue to secure payment`}
      </button>
    </form>
  );
}
