import { BusFront } from "lucide-react";

export default function AuthShell({ title, subtitle, children }) {
  return (
    <main className="flex min-h-screen items-center justify-center px-4 py-8">
      <section className="glass w-full max-w-md animate-fadeIn rounded-2xl p-6 sm:p-8">
        <div className="mb-8 flex items-center gap-3">
          <div className="grid h-12 w-12 place-items-center rounded-2xl bg-accent text-white">
            <BusFront className="h-6 w-6" />
          </div>
          <div>
            <p className="font-display text-xl font-bold text-ink">TransitPro BPMS</p>
            <p className="text-sm text-zinc-500">Kigali bus parking operations</p>
          </div>
        </div>
        <h1 className="font-display text-3xl font-bold text-ink">{title}</h1>
        <p className="mt-2 text-sm text-zinc-500">{subtitle}</p>
        <div className="mt-8">{children}</div>
      </section>
    </main>
  );
}
