import { ArrowRight, BarChart3, BusFront, CarFront, CreditCard, MapPinned, ShieldCheck, UsersRound,LocateFixedIcon } from "lucide-react";
import { Link } from "react-router-dom";

const features = [
  { icon: UsersRound, title: "Owner & Fleet Registry", desc: "Register bus owners and their fleets with detailed profiles and contact information." },
  { icon: MapPinned, title: "Parking Space Management", desc: "Track available, occupied, and maintenance spaces in real time across your yard." },
  { icon: CarFront, title: "Parking Records", desc: "Assign spaces to buses, track duration, and monitor parking status seamlessly." },
  { icon: CreditCard, title: "Payment Collection", desc: "Record payments via cash or mobile money and generate daily income reports." },
  { icon: BarChart3, title: "Reports & Analytics", desc: "View dashboard insights, income trends, and operational summaries at a glance." },
  { icon: ShieldCheck, title: "Secure & Reliable", desc: "Role-based access control ensures only authorised personnel manage operations." },
];

export default function LandingPage() {
  return (
    <div className="min-h-screen ">
      <header className="flex items-center justify-between px-6 py-4 sm:px-10 bg-amber- sticky top-0 z-50 backdrop-blur-md border-b border-white/15">
        <div className="flex items-center gap-3">
          <div className="grid h-10 w-10 place-items-center rounded-2xl bg-accent text-white">
            <BusFront className="h-5 w-5" />
          </div>
          <div>
            <p className="font-display text-lg font-bold text-ink">TransitPro BPMS</p>
            <p className="text-[11px] font-semibold uppercase tracking-wide text-zinc-500">Bus Parking Management</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <Link to="/login" className="rounded-2xl px-5 py-2.5 text-sm font-bold text-ink hover:bg-white/80">Login</Link>
          <Link to="/register" className="btn-primary rounded-2xl px-5 py-2.5 text-sm">Get Started</Link>
        </div>
      </header>

      <section className="mx-auto max-w-6xl px-6 py-16 sm:px-10 sm:py-24">
        <div className="mx-auto max-w-3xl text-center">
          <p className="mb-4 text-sm font-bold uppercase tracking-widest text-accent"><LocateFixedIcon />Kigali, Rwanda </p>
          <h1 className="font-display text-4xl font-bold leading-tight text-ink sm:text-5xl sm:leading-tight">
            Smart Bus Parking<br />Operations Management
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-zinc-600">
            TransitPro BPMS digitises bus parking yard operations — from registering owners and
            assigning parking spaces to collecting payments and generating daily income reports.
            Built for Kigali's bus terminals.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link to="/register" className="btn-primary inline-flex items-center gap-2 rounded-2xl px-6 py-3 text-base">
              Get Started-move <ArrowRight className="h-4 w-4" />
            </Link>
            <Link to="/login" className="inline-flex items-center gap-2 rounded-2xl border border-zinc-200 bg-white px-6 py-3 text-base font-bold text-ink hover:border-zinc-300">
              Sign In
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 pb-24 sm:px-10">
        <div className="mb-12 text-center">
          <p className="text-sm font-bold uppercase tracking-widest text-accent">Capabilities</p>
          <h2 className="mt-2 font-display text-3xl font-bold text-ink">Everything you need to run your yard</h2>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {features.map(({ icon: Icon, title, desc }) => (
            <article key={title} className="glass rounded-2xl p-6">
              <div className="grid h-11 w-11 place-items-center rounded-2xl bg-accent/10 text-accent">
                <Icon className="h-5 w-5" />
              </div>
              <h3 className="mt-4 font-display text-lg font-bold text-ink">{title}</h3>
              <p className="mt-2 text-sm leading-6 text-zinc-600">{desc}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="border-t border-white/60 px-6 py-6 text-center text-xs text-zinc-500">
        TransitPro Rwanda Ltd BPMS &copy; {new Date().getFullYear()} &mdash; Secure bus parking, payments, and daily income reporting.
      </section>
    </div>
  );
}
