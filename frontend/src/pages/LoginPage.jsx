import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import AuthShell from "../components/AuthShell.jsx";
import { useAuth } from "../context/AuthContext.jsx";
import { useToast } from "../context/ToastContext.jsx";
import { validateRequired } from "../utils/validators.js";

export default function LoginPage() {
  const [values, setValues] = useState({ username: "", password: "" });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const { addToast } = useToast();
  const navigate = useNavigate();

  const handleSubmit = async (event) => {
    event.preventDefault();
    const nextErrors = validateRequired(values, [
      { name: "username", label: "Username", required: true },
      { name: "password", label: "Password", required: true },
    ]);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) {
      addToast("warning", "Check the form", "Username and password are required.");
      return;
    }
    try {
      setLoading(true);
      await login(values);
      addToast("success", "Welcome back", "You are signed in to TransitPro BPMS.");
      navigate("/dashboard");
    } catch (error) {
      addToast("error", "Login failed", error.message || "Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthShell title="Sign in" subtitle="Access parking spaces, receipts, and income reports.">
      <form onSubmit={handleSubmit} className="space-y-4">
        <label>
          <span className="mb-1 block text-sm font-bold">Username</span>
          <input className="input" value={values.username} onChange={(event) => setValues({ ...values, username: event.target.value })} />
          {errors.username && <span className="mt-1 block text-xs font-bold text-red-600">{errors.username}</span>}
        </label>
        <label>
          <span className="mb-1 block text-sm font-bold">Password</span>
          <input className="input" type="password" value={values.password} onChange={(event) => setValues({ ...values, password: event.target.value })} />
          {errors.password && <span className="mt-1 block text-xs font-bold text-red-600">{errors.password}</span>}
        </label>
        <button className="btn-primary w-full" disabled={loading}>{loading ? "Signing in..." : "Login"}</button>
      </form>
      <div className="mt-5 flex items-center justify-between text-sm font-bold ">
        <Link className="text-accent" to="/forgot-password">Forgot password?</Link>
        <Link className="text-zinc-600 hover:text-accent" to="/register">Create account</Link>
        <Link className="text-zinc-600 hover:text-accent" to="/landingpage">back-to-landing page🌏</Link>
      </div>
    </AuthShell>
  );
}
