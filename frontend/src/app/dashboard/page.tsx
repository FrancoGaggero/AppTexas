import { redirect } from "next/navigation";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { Calculator } from "@/components/calculator";
import { Navbar } from "@/components/navbar";

export default async function DashboardPage() {
  const session = await getServerSession(authOptions);

  if (!session?.user) {
    redirect("/login");
  }

  return (
    <div className="min-h-screen bg-slate-950">
      <Navbar />
      <main className="mx-auto w-full max-w-6xl space-y-5 px-4 py-8">
        <section className="rounded-2xl border border-white/10 bg-slate-900 p-5">
          <h1 className="text-2xl font-bold text-white">Panel protegido</h1>
          <p className="mt-1 text-slate-300">
            Bienvenido, {session.user.name ?? session.user.email}. Tu sesion y
            datos estan protegidos.
          </p>
        </section>
        <Calculator />
      </main>
    </div>
  );
}
