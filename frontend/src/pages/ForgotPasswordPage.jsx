import { useState } from "react";
import { Link } from "react-router-dom";
import AuthShell from "../components/AuthShell.jsx";
import { useToast } from "../context/ToastContext.jsx";
import api from "../services/api.js";
import { validateRequired } from "../utils/validators.js";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const { addToast } = useToast();

  const handleSubmit = async (event) => {
    event.preventDefault();
    const nextErrors = validateRequired({ email }, [{ name: "email", label: "Email", required: true, type: "email" }]);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) {
      addToast("warning", "Email required", "Enter a valid email address.");
      return;
    }
    try {
      setLoading(true);
      await api.post("/auth/forgot-password", { email });
      addToast("success", "Recovery sent", "Check your email for the reset link.");
    } catch (error) {
      addToast("error", "Request failed", error.message || "Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthShell title="Recover password" subtitle="Send a secure recovery link to your email address.">
      <form onSubmit={handleSubmit} className="space-y-4">
        <label>
          <span className="mb-1 block text-sm font-bold">Email</span>
          <input className="input" type="email" value={email} onChange={(event) => setEmail(event.target.value)} />
          {errors.email && <span className="mt-1 block text-xs font-bold text-red-600">{errors.email}</span>}
        </label>
        <button className="btn-primary w-full" disabled={loading}>{loading ? "Sending..." : "Send recovery link"}</button>
      </form>
      <Link className="mt-5 inline-block text-sm font-bold text-accent" to="/login">Back to login</Link>
    </AuthShell>
  );
}
