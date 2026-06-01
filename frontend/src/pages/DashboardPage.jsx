import { useEffect, useState } from "react";
import { BusFront, CreditCard, MapPinned, ParkingCircle, UsersRound } from "lucide-react";
import StatCard from "../components/StatCard.jsx";
import api from "../services/api.js";
import { useToast } from "../context/ToastContext.jsx";

const barData = [
  { key: "owners", label: "Owners", color: "bg-accent" },
  { key: "buses", label: "Buses", color: "bg-emerald-500" },
  { key: "spaces", label: "Spaces", color: "bg-sky-500" },
  { key: "occupiedSpaces", label: "Occupied", color: "bg-amber-500" },
];

function SystemOverviewChart({ data }) {
  const max = Math.max(...barData.map((b) => data[b.key] || 0), 1);
  return (
    <article className="glass rounded-2xl p-6">
      <h2 className="font-display text-xl font-bold text-ink">System Overview</h2>
      <div className="mt-5 space-y-4">
        {barData.map(({ key, label, color }) => {
          const value = data[key] ?? 0;
          const pct = Math.round((value / max) * 100);
          return (
            <div key={key}>
              <div className="mb-1 flex items-center justify-between text-sm">
                <span className="font-semibold text-zinc-600">{label}</span>
                <span className="font-black text-ink">{value}</span>
              </div>
              <div className="h-3 overflow-hidden rounded-full bg-zinc-200/60">
                <div className={`h-full rounded-full transition-all duration-700 ${color}`} style={{ width: `${pct}%` }} />
              </div>
            </div>
          );
        })}
      </div>
    </article>
  );
}

export default function DashboardPage() {
  const [summary, setSummary] = useState(null);
  const { addToast } = useToast();

  useEffect(() => {
    api.get("/reports/dashboard")
      .then((response) => setSummary(response.data))
      .catch((error) => addToast("error", "Dashboard failed", error.message || "Could not load summary."));
  }, [addToast]);

  const data = summary || {};
  const money = new Intl.NumberFormat("en-RW").format(data.todayIncome || 0);

  return (
    <section className="animate-fadeIn space-y-6">
      <div>
        <p className="text-sm font-bold uppercase text-accent">Operations overview</p>
        <h1 className="font-display text-3xl font-bold text-ink">Dashboard</h1>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
        <StatCard label="Owners" value={data.owners ?? "..."} trend="+ active registry" icon={UsersRound} />
        <StatCard label="Buses" value={data.buses ?? "..."} trend="+ fleet visibility" icon={BusFront} tint="bg-emerald-100 text-emerald-700" />
        <StatCard label="Spaces" value={data.spaces ?? "..."} trend={`${data.availableSpaces ?? 0} available`} icon={MapPinned} tint="bg-sky-100 text-sky-700" />
        <StatCard label="Occupied" value={data.occupiedSpaces ?? "..."} trend={`${data.activeRecords ?? 0} active records`} icon={ParkingCircle} tint="bg-amber-100 text-amber-700" />
        <StatCard label="Today Income" value={`${money} RWF`} trend={`${data.todayPayments ?? 0} payments`} icon={CreditCard} tint="bg-green-100 text-green-700" />
      </div>
      <div className="grid gap-4 lg:grid-cols-3">
        <SystemOverviewChart data={data} />
        <article className="glass rounded-2xl p-6 lg:col-span-2">
          <h2 className="font-display text-xl font-bold text-ink">Daily workflow</h2>
          <div className="mt-5 grid gap-3 sm:grid-cols-3">
            {["Register owner and bus", "Assign available space", "Record payment and receipt"].map((item, index) => (
              <div key={item} className="rounded-2xl bg-white/70 p-4">
                <p className="text-xs font-black text-accent">STEP {index + 1}</p>
                <p className="mt-2 font-bold text-ink">{item}</p>
              </div>
            ))}
          </div>
        </article>
        <article className="glass rounded-2xl p-6">
          <h2 className="font-display text-xl font-bold text-ink">Business rules</h2>
          <p className="mt-3 text-sm leading-6 text-zinc-600">
            Parking amount is calculated from the selected space price and duration. Available spaces become occupied when a parking record is created.
          </p>
        </article>
      </div>
    </section>
  );
}
