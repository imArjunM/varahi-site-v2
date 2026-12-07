"use client";

import { Suspense, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { LoaderCircle } from "lucide-react";
import Link from "next/link";
import { DEMO_LOGIN } from "@/lib/demo";

function LoginForm() {
  const router = useRouter();
  const next = useSearchParams().get("next");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setBusy(true);
    setError("");
    const res = await fetch("/api/admin/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });
    const data = await res.json().catch(() => ({}));
    setBusy(false);
    if (!res.ok) return setError(data.error || "Couldn't sign in.");
    router.replace(next && next.startsWith("/admin") ? next : "/admin");
    router.refresh();
  }

  return (
    <form onSubmit={submit} className="w-full max-w-sm rounded-3xl border border-line bg-white p-6 sm:p-8">
      <p className="font-display text-[30px] font-bold leading-none">
        <span className="text-maroon">Varahi</span> <span className="text-leaf">Flowers</span>
      </p>
      <h1 className="mt-5 text-lg font-bold text-ink">Shop admin</h1>
      <p className="mt-1 text-sm text-muted">Sign in to update prices, photos and enquiries.</p>
      <label htmlFor="email" className="label mt-6">Email</label>
      <input id="email" name="email" type="email" autoComplete="username" required className="field" value={email} onChange={(e) => setEmail(e.target.value)} />
      <label htmlFor="password" className="label mt-4">Password</label>
      <input id="password" name="password" type="password" autoComplete="current-password" required className="field" value={password} onChange={(e) => setPassword(e.target.value)} />
      {error && <p role="alert" className="mt-4 rounded-xl bg-kumkum-soft px-3 py-2 text-sm text-kumkum">{error}</p>}
      <button disabled={busy} className="btn-primary mt-6 w-full">
        {busy && <LoaderCircle className="h-5 w-5 animate-spin" />} Sign in
      </button>

      <div className="mt-6 rounded-2xl border border-dashed border-gold/60 bg-marigold-soft/60 p-4 text-sm">
        <p className="font-bold text-ink">Demo login</p>
        <dl className="mt-2 grid grid-cols-[auto_1fr] gap-x-3 gap-y-1 text-ink/80">
          <dt className="text-muted">Email</dt>
          <dd className="font-mono text-[13px]">{DEMO_LOGIN.email}</dd>
          <dt className="text-muted">Password</dt>
          <dd className="font-mono text-[13px]">{DEMO_LOGIN.password}</dd>
        </dl>
        <button
          type="button"
          onClick={() => {
            setEmail(DEMO_LOGIN.email);
            setPassword(DEMO_LOGIN.password);
          }}
          className="mt-3 text-sm font-semibold text-leaf underline underline-offset-4"
        >
          Fill in demo login
        </button>
      </div>
      <Link href="/" className="mt-5 block text-center text-sm font-semibold text-muted hover:text-leaf">← Back to the shop</Link>
    </form>
  );
}

export default function LoginPage() {
  return (
    <main className="flex min-h-dvh items-center justify-center bg-petal px-4">
      <Suspense>
        <LoginForm />
      </Suspense>
    </main>
  );
}
