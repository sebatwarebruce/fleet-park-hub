import ManagementPage from "./ManagementPage.jsx";

const dateOnly = (value) => (value ? new Date(value).toISOString().slice(0, 10) : "");
const money = (value) => `${new Intl.NumberFormat("en-RW").format(value || 0)} RWF`;

const config = {
  title: "Parking Records",
  singular: "Parking Record",
  kicker: "Bus parking activity",
  endpoint: "/parking-records",
  lookups: [
    { key: "buses", endpoint: "/buses?limit=1000" },
    { key: "spaces", endpoint: "/parking-spaces?limit=1000" },
  ],
  initialValues: { bus: "", parkingSpace: "", parkingDate: dateOnly(new Date()), durationDays: 1, paymentStatus: "pending", recordStatus: "active" },
  rules: [
    { name: "bus", label: "Bus", required: true },
    { name: "parkingSpace", label: "Parking space", required: true },
    { name: "parkingDate", label: "Parking date", required: true },
    { name: "durationDays", label: "Duration", required: true },
  ],
  fields: (lookups) => [
    { name: "bus", label: "Bus", type: "select", options: (lookups.buses || []).map((bus) => ({ value: bus._id, label: `${bus.plateNumber} - ${bus.busType}` })) },
    { name: "parkingSpace", label: "Parking space", type: "select", options: (lookups.spaces || []).map((space) => ({ value: space._id, label: `${space.spaceNumber} - ${space.status} - ${money(space.pricePerDay)}` })) },
    { name: "parkingDate", label: "Parking date", type: "date" },
    { name: "durationDays", label: "Duration days", type: "number" },
    { name: "paymentStatus", label: "Payment status", type: "select", options: ["pending", "paid", "waived"].map((value) => ({ value, label: value })) },
    { name: "recordStatus", label: "Record status", type: "select", options: ["active", "completed", "cancelled"].map((value) => ({ value, label: value })) },
  ],
  toForm: (row) => ({
    bus: row.bus?._id || row.bus,
    parkingSpace: row.parkingSpace?._id || row.parkingSpace,
    parkingDate: dateOnly(row.parkingDate),
    durationDays: row.durationDays,
    paymentStatus: row.paymentStatus,
    recordStatus: row.recordStatus,
  }),
  columns: [
    { key: "bus", label: "Bus", render: (row) => row.bus?.plateNumber || "-" },
    { key: "parkingSpace", label: "Space", render: (row) => row.parkingSpace?.spaceNumber || "-" },
    { key: "durationDays", label: "Days" },
    { key: "totalAmount", label: "Total", render: (row) => money(row.totalAmount) },
    { key: "paymentStatus", label: "Payment" },
  ],
};

export default function ParkingRecordPage() {
  return <ManagementPage config={config} />;
}
