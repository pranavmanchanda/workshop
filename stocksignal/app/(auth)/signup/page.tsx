import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Start free trial" };

export default function SignupPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-[var(--surface-1)] px-4">
      <div className="w-full max-w-sm rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--surface-0)] p-8 shadow-[var(--shadow-md)]">
        {/* Logo */}
        <div className="mb-6 flex items-center gap-2.5">
          <span className="flex h-8 w-8 items-center justify-center rounded bg-[var(--text-accent)] text-white text-sm font-bold">SS</span>
          <span className="text-lg font-semibold text-[var(--text-primary)]">StockSignal</span>
        </div>

        {/* Trial badge */}
        <span className="inline-flex items-center rounded-full border border-[var(--border-success)] bg-[var(--bg-success)] px-2.5 py-0.5 text-xs font-medium text-[var(--text-success)]">
          14-day free trial · no card required
        </span>

        <h1 className="mt-3 text-xl font-semibold text-[var(--text-primary)]">Create your account</h1>
        <p className="mt-1 text-sm text-[var(--text-muted)]">Set up in under 10 minutes. Connect your billing data and see your first forecast.</p>

        <form className="mt-6 flex flex-col gap-4" action="/onboarding">
          <div className="flex flex-col gap-1">
            <label htmlFor="name" className="text-sm font-medium text-[var(--text-primary)]">Your name</label>
            <input
              id="name"
              type="text"
              autoComplete="name"
              placeholder="Rohan Sharma"
              className="h-9 rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface-0)] px-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] outline-none transition-shadow hover:border-[var(--border-strong)] focus:shadow-[var(--ring)]"
            />
          </div>

          <div className="flex flex-col gap-1">
            <label htmlFor="org" className="text-sm font-medium text-[var(--text-primary)]">Business name</label>
            <input
              id="org"
              type="text"
              placeholder="Rohan Supermarkets"
              className="h-9 rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface-0)] px-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] outline-none transition-shadow hover:border-[var(--border-strong)] focus:shadow-[var(--ring)]"
            />
          </div>

          <div className="flex flex-col gap-1">
            <label htmlFor="email-signup" className="text-sm font-medium text-[var(--text-primary)]">Work email</label>
            <input
              id="email-signup"
              type="email"
              autoComplete="email"
              placeholder="you@business.com"
              className="h-9 rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface-0)] px-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] outline-none transition-shadow hover:border-[var(--border-strong)] focus:shadow-[var(--ring)]"
            />
          </div>

          <div className="flex flex-col gap-1">
            <label htmlFor="phone" className="text-sm font-medium text-[var(--text-primary)]">
              WhatsApp number
              <span className="ml-1 text-xs font-normal text-[var(--text-muted)]">(for alerts)</span>
            </label>
            <input
              id="phone"
              type="tel"
              autoComplete="tel"
              placeholder="+91 98765 43210"
              className="h-9 rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface-0)] px-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] outline-none transition-shadow hover:border-[var(--border-strong)] focus:shadow-[var(--ring)]"
            />
          </div>

          <div className="flex flex-col gap-1">
            <label htmlFor="password-signup" className="text-sm font-medium text-[var(--text-primary)]">Password</label>
            <input
              id="password-signup"
              type="password"
              autoComplete="new-password"
              placeholder="At least 8 characters"
              className="h-9 rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface-0)] px-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] outline-none transition-shadow hover:border-[var(--border-strong)] focus:shadow-[var(--ring)]"
            />
          </div>

          <button
            type="submit"
            className="mt-1 h-9 rounded-[var(--radius)] bg-[var(--text-accent)] px-4 text-sm font-medium text-white transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:shadow-[var(--ring)]"
          >
            Start free trial
          </button>
        </form>

        <p className="mt-4 text-center text-xs text-[var(--text-muted)]">
          Already have an account?{" "}
          <Link href="/login" className="text-[var(--text-accent)] hover:underline">Sign in</Link>
        </p>

        <p className="mt-3 text-center text-[11px] text-[var(--text-muted)]">
          By signing up you agree to our Terms of Service and Privacy Policy.
        </p>
      </div>
    </div>
  );
}
