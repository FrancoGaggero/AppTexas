import Link from "next/link";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { SignOutButton } from "@/components/sign-out-button";

export async function Navbar() {
  const session = await getServerSession(authOptions);

  return (
    <header className="sticky top-0 z-30 border-b border-white/10 bg-slate-950/75 backdrop-blur">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-4 py-3">
        <Link href="/" className="text-lg font-semibold tracking-tight text-cyan-300">
          AppTexas
        </Link>

        <nav className="flex items-center gap-3">
          <Link
            href="/"
            className="rounded-full px-3 py-1.5 text-sm text-slate-200 transition hover:bg-white/10"
          >
            Inicio
          </Link>
          {session ? (
            <>
              <Link
                href="/dashboard"
                className="rounded-full px-3 py-1.5 text-sm text-slate-200 transition hover:bg-white/10"
              >
                Dashboard
              </Link>
              <SignOutButton />
            </>
          ) : (
            <Link
              href="/login"
              className="rounded-full bg-cyan-500 px-4 py-2 text-sm font-semibold text-slate-950 transition hover:bg-cyan-400"
            >
              Iniciar sesion
            </Link>
          )}
        </nav>
      </div>
    </header>
  );
}
