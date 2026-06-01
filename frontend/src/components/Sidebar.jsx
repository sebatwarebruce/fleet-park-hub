import { useState } from "react";
import { NavLink } from "react-router-dom";
import { BarChart3, BusFront, CarFront, CreditCard, LayoutDashboard, LogOut, MapPinned, Menu, Search, UsersRound, X } from "lucide-react";
import { useAuth } from "../context/AuthContext.jsx";

const links = [
  { to: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { to: "/owners", label: "Owners", icon: UsersRound },
  { to: "/buses", label: "Buses", icon: BusFront },
  { to: "/parking-spaces", label: "Spaces", icon: MapPinned },
  { to: "/parking-records", label: "Records", icon: CarFront },
  { to: "/payments", label: "Payments", icon: CreditCard },
  { to: "/reports", label: "Reports", icon: BarChart3 },
];

export default function Sidebar({ search, onSearch }) {
  const { user, logout } = useAuth();
  const [mobileOpen, setMobileOpen] = useState(false);
  const initials = user?.username?.slice(0, 2).toUpperCase() || "TP";

  return (
    <>
      <header className="glass sticky top-0 z-30 flex items-center gap-3 px-4 py-2 sm:px-6">
        <button className="rounded-2xl bg-white/80 p-3 shadow-glass md:hidden" onClick={() => setMobileOpen(true)} aria-label="Open navigation">
          <Menu className="h-5 w-5" />
        </button>
        <div className="flex items-center gap-2">
          <p className="font-display text-lg font-bold text-ink">TransitPro</p>
          <p className="hidden text-xs font-semibold uppercase tracking-wide text-zinc-500 md:block">BPMS</p>
        </div>
        <nav className="mx-4 hidden items-center gap-1 md:flex">
          {links.map(({ to, label, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) =>
                `flex items-center gap-2 rounded-2xl px-3 py-2 text-sm font-bold ${
                  isActive ? "bg-accent text-white shadow-glass" : "text-zinc-600 hover:bg-white/80 hover:text-ink"
                }`
              }
            >
              <Icon className="h-4 w-4" />
              {label}
            </NavLink>
          ))}
        </nav>
        <div className="ml-auto flex flex-1 items-center justify-end gap-3 md:flex-none">
          <div className="glass hidden h-10 flex-1 items-center gap-3 rounded-full px-4 md:flex md:max-w-xs">
            <Search className="h-4 w-4 text-zinc-400" />
            <input className="w-full bg-transparent text-sm outline-none placeholder:text-zinc-400" placeholder="Search..." value={search} onChange={(e) => onSearch(e.target.value)} />
          </div>
          <div className="hidden items-center gap-3 md:flex">
            <div className="grid h-9 w-9 place-items-center rounded-xl bg-accent/10 font-bold text-accent text-sm">{initials}</div>
            <div className="hidden min-w-0 lg:block">
              <p className="truncate text-sm font-bold text-ink">{user?.username || "Operator"}</p>
              <p className="text-xs text-zinc-500">{user?.role || "Receptionist"}</p>
            </div>
          </div>
          <button onClick={logout} className="rounded-xl border border-zinc-200 bg-white p-2 text-zinc-600 hover:border-red-200 hover:text-red-700" aria-label="Logout">
            <LogOut className="h-4 w-4" />
          </button>
        </div>
      </header>

      <div className="glass mx-4 mb-2 flex items-center gap-3 rounded-full px-4 py-2 md:hidden">
        <Search className="h-4 w-4 text-zinc-400" />
        <input className="w-full bg-transparent text-sm outline-none placeholder:text-zinc-400" placeholder="Search..." value={search} onChange={(e) => onSearch(e.target.value)} />
      </div>

      {mobileOpen && (
        <>
          <div className="fixed inset-0 z-40 bg-ink/30 md:hidden" onClick={() => setMobileOpen(false)} />
          <aside className="glass fixed left-3 top-3 z-50 flex h-[calc(100vh-1.5rem)] w-72 flex-col rounded-2xl p-4">
            <div className="mb-6 flex items-center justify-between">
              <div>
                <p className="font-display text-xl font-bold text-ink">TransitPro</p>
                <p className="text-xs font-semibold uppercase tracking-wide text-zinc-500">BPMS Digital</p>
              </div>
              <button className="rounded-xl p-2 hover:bg-zinc-100" onClick={() => setMobileOpen(false)} aria-label="Close navigation">
                <X className="h-5 w-5" />
              </button>
            </div>
            <nav className="flex flex-1 flex-col gap-2">
              {links.map(({ to, label, icon: Icon }) => (
                <NavLink
                  key={to}
                  to={to}
                  onClick={() => setMobileOpen(false)}
                  className={({ isActive }) =>
                    `flex items-center gap-3 rounded-2xl px-3 py-3 text-sm font-bold ${
                      isActive ? "bg-accent text-white shadow-glass" : "text-zinc-600 hover:bg-white/80 hover:text-ink"
                    }`
                  }
                >
                  <Icon className="h-5 w-5" />
                  {label}
                </NavLink>
              ))}
            </nav>
            <div className="mt-4 rounded-2xl bg-white/70 p-3">
              <div className="mb-3 flex items-center gap-3">
                <div className="grid h-10 w-10 place-items-center rounded-2xl bg-accent/10 font-bold text-accent">{initials}</div>
                <div className="min-w-0">
                  <p className="truncate text-sm font-bold text-ink">{user?.username || "Operator"}</p>
                  <p className="text-xs text-zinc-500">{user?.role || "Receptionist"}</p>
                </div>
              </div>
              <button onClick={logout} className="flex w-full items-center justify-center gap-2 rounded-2xl border border-zinc-200 bg-white px-3 py-2 text-sm font-bold text-ink hover:border-red-200 hover:text-red-700">
                <LogOut className="h-4 w-4" />
                Logout
              </button>
            </div>
          </aside>
        </>
      )}
    </>
  );
}
