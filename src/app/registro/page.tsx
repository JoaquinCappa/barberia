"use client";

import { Suspense, useActionState, useEffect, useState } from "react";
import { signIn } from "next-auth/react";
import { useRouter, useSearchParams } from "next/navigation";
import { useCookieLang } from "@/components/LangProvider";
import { safeNext } from "@/lib/i18n";
import Link from "next/link";

import { registerCustomer } from "@/lib/actions/customer-auth";

export default function RegistroPage() {
  return (
    <Suspense fallback={null}>
      <RegistroForm />
    </Suspense>
  );
}

function RegistroForm() {
  const router = useRouter();
  const next = safeNext(useSearchParams().get("next"));
  const { t } = useCookieLang();

  const [state, formAction, pending] = useActionState(
    registerCustomer,
    null,
  );

  const [loggingIn, setLoggingIn] = useState(false);

  useEffect(() => {
    if (!state?.success || loggingIn) return;

    setLoggingIn(true);

    signIn("credentials", {
      email: state.email,
      password: state.password,
      role: "CUSTOMER",
      redirect: false,
    }).then((res) => {
      if (res?.ok) {
        router.push(next ?? "/cliente");
      } else {
        router.push("/login");
      }
    });
  }, [state, loggingIn, router, next]);

  return (
    <main className="grid min-h-screen place-items-center bg-stone-950 px-6 text-stone-100">
      <div className="w-full max-w-md">

        <div className="mb-8 text-center">
          <p className="text-sm font-semibold tracking-[0.25em] text-amber-400">
            AGENDA
          </p>

          <h1 className="mt-4 text-3xl font-semibold tracking-tight">
            {t.registerTitle}
          </h1>

          <p className="mt-2 text-sm text-stone-400">
            {t.registerHint}
          </p>
        </div>

        <div className="rounded-2xl border border-stone-800 bg-stone-900 p-7 shadow-2xl">

          <form action={formAction} className="space-y-4">

            <div>
              <label className="mb-1.5 block text-sm font-medium text-stone-300">
                {t.name}
              </label>

              <input
                name="name"
                type="text"
                required
                autoComplete="name"
                placeholder="Joaquín Cappa"
                className="w-full rounded-xl border border-stone-700 bg-stone-800 px-4 py-3 text-sm text-stone-100 outline-none transition placeholder:text-stone-600 focus:border-amber-400 focus:ring-1 focus:ring-amber-400"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-sm font-medium text-stone-300">
                {t.email}
              </label>

              <input
                name="email"
                type="email"
                required
                autoComplete="email"
                placeholder="tu@email.com"
                className="w-full rounded-xl border border-stone-700 bg-stone-800 px-4 py-3 text-sm text-stone-100 outline-none transition placeholder:text-stone-600 focus:border-amber-400 focus:ring-1 focus:ring-amber-400"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-sm font-medium text-stone-300">
                {t.phone}
              </label>

              <input
                name="phone"
                type="tel"
                required
                autoComplete="tel"
                placeholder="261 123 4567"
                className="w-full rounded-xl border border-stone-700 bg-stone-800 px-4 py-3 text-sm text-stone-100 outline-none transition placeholder:text-stone-600 focus:border-amber-400 focus:ring-1 focus:ring-amber-400"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-sm font-medium text-stone-300">
                {t.password}
              </label>

              <input
                name="password"
                type="password"
                required
                minLength={8}
                autoComplete="new-password"
                placeholder={t.passwordMin}
                className="w-full rounded-xl border border-stone-700 bg-stone-800 px-4 py-3 text-sm text-stone-100 outline-none transition placeholder:text-stone-600 focus:border-amber-400 focus:ring-1 focus:ring-amber-400"
              />
            </div>

            {state && !state.success && (
              <div className="rounded-xl border border-red-900/50 bg-red-950/30 px-4 py-3 text-sm text-red-400">
                {state.error}
              </div>
            )}

            <button
              type="submit"
              disabled={pending || loggingIn}
              className="w-full rounded-xl bg-amber-400 px-4 py-3 text-sm font-semibold text-stone-950 transition hover:bg-amber-300 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {pending
                ? t.creatingAccount
                : loggingIn
                  ? t.loggingIn
                  : t.createAccount}
            </button>
          </form>

          <div className="my-6 flex items-center gap-3">
            <div className="h-px flex-1 bg-stone-800" />

            <span className="text-xs text-stone-600">{t.or}</span>

            <div className="h-px flex-1 bg-stone-800" />
          </div>

          <p className="text-center text-sm text-stone-400">
            {t.haveAccount}{" "}
            <Link
              href={next ? `/login?next=${encodeURIComponent(next)}` : "/login"}
              className="font-medium text-amber-400 hover:text-amber-300"
            >
              {t.loginTitle}
            </Link>
          </p>
        </div>

        <p className="mt-6 text-center text-xs text-stone-600">
          {t.registerFooter}
        </p>
      </div>
    </main>
  );
}