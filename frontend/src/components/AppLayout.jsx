import { useState } from "react";
import { Outlet } from "react-router-dom";
import Footer from "./Footer.jsx";
import Sidebar from "./Sidebar.jsx";

export default function AppLayout() {
  const [search, setSearch] = useState("");

  return (
    <div className="flex min-h-screen flex-col">
      <Sidebar search={search} onSearch={setSearch} />
      <main className="flex-1 px-4 pb-6 sm:px-6">
        <Outlet context={{ search }} />
      </main>
      <Footer />
    </div>
  );
}
