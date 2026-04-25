"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ShieldCheck } from "lucide-react";
import { useAuth } from "@/components/auth-provider";

type Tab = "login" | "register";

export function AccountShell() {
  const [tab, setTab] = useState<Tab>("login");
  const [loginValues, setLoginValues] = useState({ email: "", password: "" });
  const [registerValues, setRegisterValues] = useState({
    name: "",
    email: "",
    password: ""
  });
  const [submitting, setSubmitting] = useState(false);
  const { error, isConfigured, loading, loginWithEmail, loginWithGoogle, logout, profile, registerWithEmail, user } =
    useAuth();

  const helperText = useMemo(() => {
    if (isConfigured) {
      return "Login is optional for browsing and becomes required at wishlist or checkout.";
    }

    return "Firebase is not configured yet, so these forms are ready but currently in setup mode.";
  }, [isConfigured]);

  async function handleLoginSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitting(true);
    try {
      await loginWithEmail(loginValues.email, loginValues.password);
    } finally {
      setSubmitting(false);
    }
  }

  async function handleRegisterSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitting(true);
    try {
      await registerWithEmail(
        registerValues.name,
        registerValues.email,
        registerValues.password
      );
    } finally {
      setSubmitting(false);
    }
  }

  if (loading) {
    return (
      <div className="rounded-3xl border border-border bg-white p-8 shadow-card">
        <p className="text-sm text-plum/70">Loading account…</p>
      </div>
    );
  }

  if (user) {
    return (
      <div className="grid gap-6 lg:grid-cols-[1.1fr,0.9fr]">
        <section className="rounded-3xl border border-border bg-white p-8 shadow-card">
          <p className="text-xs uppercase tracking-[0.2em] text-rose/80">
            Welcome back
          </p>
          <h1 className="mt-3 font-serif text-4xl text-plum">
            {profile?.displayName || user.displayName || "Sunset Glitter Customer"}
          </h1>
          <p className="mt-3 text-sm leading-6 text-plum/70">
            Order history and wishlist surfaces are in place for Phase 1, ready
            to be fed by Firestore once commerce flows are wired in Phase 2.
          </p>

          <div className="mt-8 grid gap-4 md:grid-cols-2">
            <div className="rounded-2xl bg-blush p-5">
              <h2 className="font-serif text-2xl text-plum">Orders</h2>
              <p className="mt-2 text-sm text-plum/70">
                No confirmed orders yet. Completed Razorpay purchases will appear
                here in the next phase.
              </p>
            </div>
            <div className="rounded-2xl bg-sage-soft p-5">
              <h2 className="font-serif text-2xl text-plum">Wishlist</h2>
              <p className="mt-2 text-sm text-plum/70">
                Wishlist storage is reserved in the user profile schema and will
                hydrate here once active catalogue items are published.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => logout()}
            className="mt-8 inline-flex rounded-full border border-border px-5 py-3 text-sm font-semibold text-plum transition hover:bg-blush-soft"
          >
            Sign out
          </button>
        </section>

        <aside className="rounded-3xl border border-border bg-plum p-8 text-white shadow-card">
          <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10">
            <ShieldCheck className="h-5 w-5 text-gold" />
          </div>
          <h2 className="mt-6 font-serif text-3xl">Admin Access</h2>
          <p className="mt-3 text-sm leading-6 text-white/75">
            The `/admin` route is gated against the signed-in user&apos;s
            Firestore profile. Only users with `isAdmin: true` can stay there.
          </p>
          <Link
            href="/admin"
            className="mt-6 inline-flex rounded-full bg-gold px-5 py-3 text-sm font-semibold text-plum transition hover:opacity-90"
          >
            Admin Login
          </Link>
        </aside>
      </div>
    );
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[1.05fr,0.95fr]">
      <section className="rounded-3xl border border-border bg-white p-8 shadow-card">
        <p className="text-xs uppercase tracking-[0.2em] text-rose/80">
          Account
        </p>
        <h1 className="mt-3 font-serif text-4xl text-plum">
          Login or create your account
        </h1>
        <p className="mt-3 text-sm leading-6 text-plum/70">{helperText}</p>

        <div className="mt-8 inline-flex rounded-full bg-blush p-1">
          {(["login", "register"] as const).map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setTab(item)}
              className={`rounded-full px-5 py-2 text-sm font-semibold transition ${
                tab === item ? "bg-plum text-white" : "text-plum/70"
              }`}
            >
              {item === "login" ? "Login" : "Register"}
            </button>
          ))}
        </div>

        {tab === "login" ? (
          <form onSubmit={handleLoginSubmit} className="mt-8 space-y-4">
            <Field
              label="Email"
              type="email"
              value={loginValues.email}
              onChange={(value) =>
                setLoginValues((current) => ({ ...current, email: value }))
              }
            />
            <Field
              label="Password"
              type="password"
              value={loginValues.password}
              onChange={(value) =>
                setLoginValues((current) => ({ ...current, password: value }))
              }
            />
            <button
              type="submit"
              disabled={submitting}
              className="w-full rounded-full bg-rose px-5 py-3 text-sm font-semibold text-white transition hover:bg-rose-deep disabled:cursor-not-allowed disabled:opacity-70"
            >
              {submitting ? "Signing in…" : "Sign in"}
            </button>
          </form>
        ) : (
          <form onSubmit={handleRegisterSubmit} className="mt-8 space-y-4">
            <Field
              label="Full name"
              value={registerValues.name}
              onChange={(value) =>
                setRegisterValues((current) => ({ ...current, name: value }))
              }
            />
            <Field
              label="Email"
              type="email"
              value={registerValues.email}
              onChange={(value) =>
                setRegisterValues((current) => ({ ...current, email: value }))
              }
            />
            <Field
              label="Password"
              type="password"
              value={registerValues.password}
              onChange={(value) =>
                setRegisterValues((current) => ({ ...current, password: value }))
              }
            />
            <button
              type="submit"
              disabled={submitting}
              className="w-full rounded-full bg-rose px-5 py-3 text-sm font-semibold text-white transition hover:bg-rose-deep disabled:cursor-not-allowed disabled:opacity-70"
            >
              {submitting ? "Creating account…" : "Create account"}
            </button>
          </form>
        )}

        <button
          type="button"
          onClick={() => loginWithGoogle()}
          className="mt-4 w-full rounded-full border border-border px-5 py-3 text-sm font-semibold text-plum transition hover:bg-blush-soft"
        >
          Continue with Google
        </button>

        {error ? <p className="mt-4 text-sm text-rose-deep">{error}</p> : null}
      </section>

      <aside className="rounded-3xl border border-border bg-plum p-8 text-white shadow-card">
        <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10">
          <ShieldCheck className="h-5 w-5 text-gold" />
        </div>
        <h2 className="mt-6 font-serif text-3xl">Admin Login</h2>
        <p className="mt-3 text-sm leading-6 text-white/75">
          Admin access is intentionally separate. The button below routes to
          `/admin`, where we verify the signed-in user&apos;s Firestore profile.
        </p>
        <Link
          href="/admin"
          className="mt-6 inline-flex rounded-full bg-gold px-5 py-3 text-sm font-semibold text-plum transition hover:opacity-90"
        >
          Open admin gate
        </Link>
      </aside>
    </div>
  );
}

function Field({
  label,
  onChange,
  type = "text",
  value
}: {
  label: string;
  onChange: (value: string) => void;
  type?: string;
  value: string;
}) {
  return (
    <label className="block">
      <span className="mb-2 block text-sm font-medium text-plum">{label}</span>
      <input
        type={type}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="w-full rounded-2xl border border-border bg-blush-soft px-4 py-3 text-sm text-plum outline-none transition focus:border-rose"
      />
    </label>
  );
}

