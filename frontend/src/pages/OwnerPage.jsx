import ManagementPage from "./ManagementPage.jsx";

const config = {
  title: "Owners",
  singular: "Owner",
  kicker: "Bus owner registry",
  endpoint: "/owners",
  initialValues: { name: "", phone: "", email: "" },
  rules: [
    { name: "name", label: "Owner name", required: true },
    { name: "phone", label: "Phone", required: true, type: "phone" },
  ],
  fields: () => [
    { name: "name", label: "Owner name", placeholder: "e.g. Jean Mugisha" },
    { name: "phone", label: "Phone", placeholder: "0781234567" },
    { name: "email", label: "Email", type: "email", placeholder: "owner@example.com", wide: true },
  ],
  columns: [
    { key: "name", label: "Name" },
    { key: "phone", label: "Phone" },
    { key: "email", label: "Email", render: (row) => row.email || "-" },
  ],
};

export default function OwnerPage() {
  return <ManagementPage config={config} />;
}
