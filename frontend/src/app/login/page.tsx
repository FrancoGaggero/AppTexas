"use client";

import Link from "next/link";
import { useState } from "react";
import { signIn } from "next-auth/react";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setLoading(true);

    const result = await signIn("credentials", {
      email,
      password,
      redirect: false,
      callbackUrl: "/dashboard",
    });

    setLoading(false);
    if (result?.error) {
      setError("Credenciales invalidas.");
      return;
    }
    window.location.href = "/dashboard";
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-950 px-4">
      <section className="w-full max-w-md rounded-3xl border border-white/10 bg-slate-900/90 p-6">
        <h1 className="text-2xl font-bold text-white">Iniciar sesion</h1>
        <p className="mt-1 text-sm text-slate-400">
          Accede a tu calculadora protegida.
        </p>

        <form onSubmit={onSubmit} className="mt-5 space-y-3">
          <input
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            type="email"
            placeholder="Email"
            required
            className="w-full rounded-xl border border-white/15 bg-slate-950 px-3 py-2 text-white outline-none focus:border-cyan-400"
          />
          <input
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            type="password"
            placeholder="Password"
            required
            className="w-full rounded-xl border border-white/15 bg-slate-950 px-3 py-2 text-white outline-none focus:border-cyan-400"
          />
          {error ? <p className="text-sm text-rose-400">{error}</p> : null}
          <button
            disabled={loading}
            type="submit"
            className="w-full rounded-xl bg-cyan-500 px-4 py-2 font-semibold text-slate-950 transition hover:bg-cyan-400 disabled:opacity-70"
          >
            {loading ? "Entrando..." : "Entrar"}
          </button>
        </form>

        <button
          onClick={() => signIn("google", { callbackUrl: "/dashboard" })}
          className="mt-3 w-full rounded-xl border border-white/20 px-4 py-2 font-semibold text-white transition hover:bg-white/10"
          type="button"
        >
          Continuar con Google
        </button>

        <p className="mt-4 text-sm text-slate-400">
          No tenes cuenta?{" "}
          <Link href="/register" className="text-cyan-300 hover:underline">
            Registrate
          </Link>
        </p>
      </section>
    </main>
  );
}
