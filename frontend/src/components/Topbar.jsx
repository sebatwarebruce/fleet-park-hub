import { Menu, Search } from "lucide-react";

export default function Topbar({ search, onSearch, onMenu }) {
  return (
    <header className="sticky top-0 z-20 flex items-center gap-3 px-4 py-3 backdrop-blur-xl sm:px-6">
      <button className="rounded-2xl bg-white/80 p-3 shadow-glass md:hidden" onClick={onMenu} aria-label="Open sidebar">
        <Menu className="h-5 w-5" />
      </button>
      <div className="glass flex h-12 flex-1 items-center gap-3 rounded-full px-4">
        <Search className="h-5 w-5 text-zinc-400" />
        <input className="w-full bg-transparent text-sm outline-none placeholder:text-zinc-400" placeholder="Search buses, owners, spaces, receipts..." value={search} onChange={(e) => onSearch(e.target.value)} />
      </div>
    </header>
  );
}
