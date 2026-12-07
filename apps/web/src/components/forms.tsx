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

export function SignUpForm() {
  const [state, action, pending] = useActionState(signUp, undefined);
  return (
    <form action={action} className="grid gap-5" noValidate>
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
      <label className="flex items-start gap-3 text-sm">
        <input type="checkbox" name="marketing" value="yes" className="mt-px size-[22px] flex-none accent-plum" />
        <span>Send me news and member offers by email. <span className="text-muted">(Optional. You can unsubscribe at any time.)</span></span>
      </label>
      <ErrorLine state={state} />
      <button className="btn min-h-14 w-full text-base" type="submit" disabled={pending}>
        {pending ? "Creating your account…" : "Continue"}
      </button>
      <p className="m-0 text-center text-sm text-muted">
        Already a member? <Link href="/login">Log in</Link>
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

export function CheckoutForm({ price }: { price: string }) {
  const [state, action, pending] = useActionState(startCheckout, undefined);
  return (
    <form action={action} className="grid gap-5" noValidate>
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
