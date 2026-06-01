import { useEffect, useState } from "react";
import { CalendarDays, ReceiptText } from "lucide-react";
import DataTable from "../components/DataTable.jsx";
import StatCard from "../components/StatCard.jsx";
import { useToast } from "../context/ToastContext.jsx";
import api from "../services/api.js";

const today = () => new Date().toISOString().slice(0, 10);
const money = (value) => `${new Intl.NumberFormat("en-RW").format(value || 0)} RWF`;

export default function ReportsPage() {
  const [date, setDate] = useState(today());
  const [report, setReport] = useState({ payments: [], totalIncome: 0, paymentCount: 0 });
  const { addToast } = useToast();

  const loadReport = () => {
    api.get(`/reports/daily-income?date=${date}`)
      .then((response) => {
        setReport(response.data);
        addToast("success", "Report loaded", "Daily income report is up to date.");
      })
      .catch((error) => addToast("error", "Report failed", error.message || "Could not load report."));
  };

  useEffect(() => {
    loadReport();
  }, []);

  return (
    <section className="animate-fadeIn space-y-5">
      <div>
        <p className="text-sm font-bold uppercase text-accent">Receipts and analytics</p>
        <h1 className="font-display text-3xl font-bold text-ink">Reports</h1>
      </div>
      <div className="glass flex flex-col gap-3 rounded-2xl p-4 sm:flex-row sm:items-end">
        <label className="flex-1">
          <span className="mb-1 block text-sm font-bold">Report date</span>
          <input className="input" type="date" value={date} onChange={(event) => setDate(event.target.value)} />
        </label>
        <button className="btn-primary" onClick={loadReport}>Generate report</button>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <StatCard label="Daily income" value={money(report.totalIncome)} trend="Collected payments" icon={CalendarDays} />
        <StatCard label="Payment count" value={report.paymentCount} trend="Receipt lines" icon={ReceiptText} tint="bg-green-100 text-green-700" />
      </div>
      <DataTable
        rows={report.payments || []}
        columns={[
          { key: "plate", label: "Bus", render: (row) => row.parkingRecord?.bus?.plateNumber || "-" },
          { key: "owner", label: "Owner", render: (row) => row.parkingRecord?.bus?.owner?.name || "-" },
          { key: "space", label: "Space", render: (row) => row.parkingRecord?.parkingSpace?.spaceNumber || "-" },
          { key: "amount", label: "Amount", render: (row) => money(row.amount) },
          { key: "method", label: "Method" },
        ]}
      />
    </section>
  );
}
