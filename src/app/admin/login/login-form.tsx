"use client";

import { useActionState } from "react";
import { signInAdmin } from "./actions";
import {
  initialAdminLoginState,
  type AdminLoginError,
} from "./state";

const inputClass =
  "mt-2 w-full rounded-xl border border-apple-border bg-apple-bg px-4 py-3 text-[15px] text-apple-label outline-none transition-colors focus:border-apple-link focus:ring-2 focus:ring-apple-link/20";
const labelClass = "block text-[13px] font-medium text-apple-label";

const errorMessages: Record<AdminLoginError, string> = {
  required: "Enter your email and password.",
  invalid: "Incorrect email or password.",
  rate_limited: "Too many sign-in attempts. Please wait and try again.",
};

export function AdminLoginForm() {
  const [state, formAction, isPending] = useActionState(
    signInAdmin,
    initialAdminLoginState,
  );

  return (
    <form action={formAction} className="mt-6 space-y-4">
      <div>
        <label htmlFor="email" className={labelClass}>
          Email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          required
          maxLength={320}
          autoComplete="email"
          className={inputClass}
        />
      </div>

      <div>
        <label htmlFor="password" className={labelClass}>
          Password
        </label>
        <input
          id="password"
          name="password"
          type="password"
          required
          maxLength={256}
          autoComplete="current-password"
          className={inputClass}
        />
      </div>

      {state.error ? (
        <p
          role="alert"
          className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm leading-relaxed text-red-700"
        >
          {errorMessages[state.error]}
        </p>
      ) : null}

      <button
        type="submit"
        disabled={isPending}
        className="inline-flex min-h-11 w-full items-center justify-center rounded-full bg-apple-link px-6 text-[17px] text-white transition-[background-color,opacity] duration-200 hover:bg-[var(--apple-link-hover)] active:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {isPending ? "Signing in..." : "Sign in"}
      </button>
    </form>
  );
}
