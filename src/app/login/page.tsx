"use client";

import { signIn } from "next-auth/react";
import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { getSession } from "next-auth/react";
import Link from "next/link";
import { Suspense } from "react";
import { useCookieLang } from "@/components/LangProvider";
import { safeNext } from "@/lib/i18n";

export default function LoginPage() {
  return (
    <Suspense fallback={null}>
      <LoginForm />
    </Suspense>
  );
}

function LoginForm() {
  const router = useRouter();
  const next = safeNext(useSearchParams().get("next"));
  const { t } = useCookieLang();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

 const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    const res = await signIn("credentials", {
      email,
      password,
      redirect: false,
    });

    if (res?.error) {
      setError(t.loginError);
      setLoading(false);
      return;
    }

    const session = await getSession();

    if (next && session?.user?.role !== "ADMIN") {
      router.push(next);
    } else if (session?.user?.role === "ADMIN") {
      router.push("/dashboard");
    } else {
      router.push("/cuenta");
    }
  };

  return (
    <main className="grid min-h-screen place-items-center bg-stone-950 p-6 text-stone-100">
      <div className="w-full max-w-sm rounded-2xl border border-stone-800 bg-stone-900 p-8">
        <h1 className="mt-3 text-2xl font-semibold">
          {t.loginTitle}
        </h1>

        <p className="mt-2 text-sm text-stone-400">
          {t.loginHint}
        </p>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div>
            <label className="mb-1 block text-sm font-medium text-stone-400">
              {t.email}
            </label>

            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-lg border border-stone-700 bg-stone-800 px-3 py-2 text-stone-100 placeholder-stone-500 focus:border-amber-400 focus:outline-none"
              placeholder="tu@email.com"
            />
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium text-stone-400">
              {t.password}
            </label>

            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full rounded-lg border border-stone-700 bg-stone-800 px-3 py-2 text-stone-100 placeholder-stone-500 focus:border-amber-400 focus:outline-none"
              placeholder="••••••••"
            />
          </div>

          {error && (
            <p className="text-sm text-red-400">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-lg bg-amber-400 px-4 py-2 font-semibold text-stone-950 hover:bg-amber-300 disabled:opacity-50"
          >
            {loading ? t.loggingIn : t.loginTitle}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-stone-400">
            {t.noAccount}{" "}
            <Link
              href={next ? `/registro?next=${encodeURIComponent(next)}` : "/registro"}
              className="text-amber-400 hover:underline"
            >
              {t.createAccount}
            </Link>
        </p>
      </div>
    </main>
  );
}