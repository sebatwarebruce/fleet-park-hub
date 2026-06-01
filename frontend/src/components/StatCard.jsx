export default function StatCard({ label, value, trend, icon: Icon, tint = "bg-accent/10 text-accent" }) {
  return (
    <article className="glass rounded-2xl p-5">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-[13px] font-bold uppercase text-zinc-500">{label}</p>
          <p className="mt-2 text-2xl font-black text-ink">{value}</p>
          <p className="mt-2 text-xs font-semibold text-emerald-700">{trend}</p>
        </div>
        {Icon && (
          <div className={`grid h-11 w-11 place-items-center rounded-2xl ${tint}`}>
            <Icon className="h-5 w-5" />
          </div>
        )}
      </div>
    </article>
  );
}
