import ManagementPage from "./ManagementPage.jsx";

const config = {
  title: "Buses",
  singular: "Bus",
  kicker: "Fleet registry",
  endpoint: "/buses",
  lookups: [{ key: "owners", endpoint: "/owners?limit=1000" }],
  initialValues: { plateNumber: "", busType: "", capacity: 30, owner: "" },
  rules: [
    { name: "plateNumber", label: "Plate number", required: true, type: "plate" },
    { name: "busType", label: "Bus type", required: true },
    { name: "owner", label: "Owner", required: true },
  ],
  fields: (lookups) => [
    { name: "plateNumber", label: "Plate number", placeholder: "RAA123A" },
    { name: "busType", label: "Bus type", type: "select", options: ["Coaster", "Minibus", "Coach", "Shuttle", "Other"].map((value) => ({ value, label: value })) },
    { name: "capacity", label: "Capacity", type: "number" },
    { name: "owner", label: "Owner", type: "select", options: (lookups.owners || []).map((owner) => ({ value: owner._id, label: `${owner.name} - ${owner.phone}` })) },
  ],
  toForm: (row) => ({ plateNumber: row.plateNumber, busType: row.busType, capacity: row.capacity, owner: row.owner?._id || row.owner }),
  columns: [
    { key: "plateNumber", label: "Plate" },
    { key: "busType", label: "Type" },
    { key: "capacity", label: "Capacity" },
    { key: "owner", label: "Owner", render: (row) => row.owner?.name || "-" },
  ],
};

export default function BusPage() {
  return <ManagementPage config={config} />;
}
