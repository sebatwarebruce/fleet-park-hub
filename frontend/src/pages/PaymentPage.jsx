import ManagementPage from "./ManagementPage.jsx";

const money = (value) => `${new Intl.NumberFormat("en-RW").format(value || 0)} RWF`;

const config = {
  title: "Payments",
  singular: "Payment",
  kicker: "Parking fee collection",
  endpoint: "/payments",
  lookups: [{ key: "records", endpoint: "/parking-records?limit=1000" }],
  initialValues: { parkingRecord: "", amount: "", method: "", transactionReference: "", paymentDate: new Date().toISOString().slice(0, 10) },
  rules: [
    { name: "parkingRecord", label: "Parking record", required: true },
    { name: "amount", label: "Amount", required: true },
    { name: "method", label: "Payment method", required: true },
    { name: "paymentDate", label: "Payment date", required: true },
  ],
  fields: (lookups) => [
    { name: "parkingRecord", label: "Parking record", type: "select", options: (lookups.records || []).map((record) => ({ value: record._id, label: `${record.bus?.plateNumber || "Bus"} - ${money(record.totalAmount)}` })) },
    { name: "amount", label: "Amount", type: "number", placeholder: "5000" },
    { name: "method", label: "Method", type: "select", options: ["Cash", "Mobile Money", "Card", "Bank Transfer"].map((value) => ({ value, label: value })) },
    { name: "paymentDate", label: "Payment date", type: "date" },
    { name: "transactionReference", label: "Transaction reference", placeholder: "MOMO reference", wide: true },
  ],
  columns: [
    { key: "parkingRecord", label: "Record", render: (row) => row.parkingRecord?.bus?.plateNumber || "-" },
    { key: "amount", label: "Amount", render: (row) => money(row.amount) },
    { key: "method", label: "Method" },
    { key: "receivedBy", label: "Received by", render: (row) => row.receivedBy?.username || "-" },
  ],
};

export default function PaymentPage() {
  return <ManagementPage config={config} />;
}
