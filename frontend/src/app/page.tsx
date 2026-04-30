import Link from "next/link";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { Calculator } from "@/components/calculator";
import { Navbar } from "@/components/navbar";

export default async function Home() {
  const session = await getServerSession(authOptions);

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950">
      <Navbar />
      <main className="mx-auto flex w-full max-w-6xl flex-col gap-8 px-4 py-10">
        <section className="rounded-3xl border border-cyan-300/20 bg-slate-900/70 p-6">
          <h1 className="text-3xl font-extrabold tracking-tight text-white md:text-5xl">
            Calculadora estilo TI-Nspire CX II CAS
          </h1>
          <p className="mt-3 max-w-3xl text-slate-300">
            AppTexas combina autenticacion segura, Google Auth y un entorno de
            calculo cientifico para estudio y trabajo tecnico.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            {session ? (
              <Link
                href="/dashboard"
                className="rounded-full bg-cyan-500 px-5 py-2 font-semibold text-slate-950 transition hover:bg-cyan-400"
              >
                Ir al dashboard
              </Link>
            ) : (
              <>
                <Link
                  href="/login"
                  className="rounded-full bg-cyan-500 px-5 py-2 font-semibold text-slate-950 transition hover:bg-cyan-400"
                >
                  Iniciar sesion
                </Link>
                <Link
                  href="/register"
                  className="rounded-full border border-cyan-300/40 px-5 py-2 font-semibold text-cyan-200 transition hover:bg-cyan-400/10"
                >
                  Crear cuenta
                </Link>
              </>
            )}
          </div>
        </section>

        <Calculator />
      </main>
    </div>
  );
}
