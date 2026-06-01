import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import AuthShell from "../components/AuthShell.jsx";
import { useAuth } from "../context/AuthContext.jsx";
import { useToast } from "../context/ToastContext.jsx";
import { validateRequired } from "../utils/validators.js";

export default function RegisterPage() {
  const [values, setValues] = useState({ username: "", email: "", password: "", role: "Receptionist" });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const { register } = useAuth();
  const { addToast } = useToast();
  const navigate = useNavigate();

  const handleSubmit = async (event) => {
    event.preventDefault();
    const nextErrors = validateRequired(values, [
      { name: "username", label: "Username", required: true },
      { name: "email", label: "Email", required: true, type: "email" },
      { name: "password", label: "Password", required: true, type: "password" },
    ]);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) {
      addToast("warning", "Check the form", "Fix the highlighted registration fields.");
      return;
    }
    try {
      setLoading(true);
      await register(values);
      addToast("success", "Account created", "Your BPMS workspace is ready.");
      navigate("/dashboard");
    } catch (error) {
      addToast("error", "Registration failed", error.message || "Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthShell title="Create account" subtitle="Set up an operator account for TransitPro BPMS.">
      <form onSubmit={handleSubmit} className="space-y-4">
        {[
          ["username", "Username", "text"],
          ["email", "Email", "email"],
          ["password", "Password", "password"],
        ].map(([name, label, type]) => (
          <label key={name}>
            <span className="mb-1 block text-sm font-bold">{label}</span>
            <input className="input" type={type} value={values[name]} onChange={(event) => setValues({ ...values, [name]: event.target.value })} />
            {errors[name] && <span className="mt-1 block text-xs font-bold text-red-600">{errors[name]}</span>}
          </label>
        ))}
        <label>
          <span className="mb-1 block text-sm font-bold">Role</span>
          <select className="input" value={values.role} onChange={(event) => setValues({ ...values, role: event.target.value })}>
            <option>Receptionist</option>
            
          </select>
        </label>
        <button className="btn-primary w-full" disabled={loading}>{loading ? "Creating..." : "Register"}</button>
      </form>
      <p className="mt-5 text-sm font-bold text-zinc-600">Already registered? <Link className="text-accent" to="/login">Login</Link></p>
    </AuthShell>
  );
}
