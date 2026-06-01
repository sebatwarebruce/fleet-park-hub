import ManagementPage from "./ManagementPage.jsx";

const money = (value) => `${new Intl.NumberFormat("en-RW").format(value || 0)} RWF`;

const config = {
  title: "Parking Spaces",
  singular: "Parking Space",
  kicker: "Space availability",
  endpoint: "/parking-spaces",
  initialValues: { spaceNumber: "", location: "", pricePerDay: "", status: "available" },
  rules: [
    { name: "spaceNumber", label: "Space number", required: true },
    { name: "location", label: "Location", required: true },
    { name: "pricePerDay", label: "Price per day", required: true },
  ],
  fields: () => [
    { name: "spaceNumber", label: "Space number", placeholder: "A-01" },
    { name: "location", label: "Location", placeholder: "Kigali main yard" },
    { name: "pricePerDay", label: "Price per day", type: "number", placeholder: "5000" },
    { name: "status", label: "Status", type: "select", options: ["available", "occupied", "maintenance"].map((value) => ({ value, label: value })) },
  ],
  columns: [
    { key: "spaceNumber", label: "Space" },
    { key: "location", label: "Location" },
    { key: "pricePerDay", label: "Price", render: (row) => money(row.pricePerDay) },
    { key: "status", label: "Status" },
  ],
};

export default function ParkingSpacePage() {
  return <ManagementPage config={config} />;
}
