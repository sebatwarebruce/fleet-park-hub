import { Navigate, Route, Routes } from "react-router-dom";
import AppLayout from "./components/AppLayout.jsx";
import ProtectedRoute from "./components/ProtectedRoute.jsx";
import DashboardPage from "./pages/DashboardPage.jsx";
import ForgotPasswordPage from "./pages/ForgotPasswordPage.jsx";
import LandingPage from "./pages/LandingPage.jsx";
import LoginPage from "./pages/LoginPage.jsx";
import RegisterPage from "./pages/RegisterPage.jsx";
import ReportsPage from "./pages/ReportsPage.jsx";
import OwnerPage from "./pages/OwnerPage.jsx";
import BusPage from "./pages/BusPage.jsx";
import ParkingSpacePage from "./pages/ParkingSpacePage.jsx";
import ParkingRecordPage from "./pages/ParkingRecordPage.jsx";
import PaymentPage from "./pages/PaymentPage.jsx";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />
      <Route path="/forgot-password" element={<ForgotPasswordPage />} />
      <Route path="/landing-page" element={<LandingPage />} />
      <Route element={<ProtectedRoute />}>
        <Route element={<AppLayout />}>
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/owners" element={<OwnerPage />} />
          <Route path="/buses" element={<BusPage />} />
          <Route path="/parking-spaces" element={<ParkingSpacePage />} />
          <Route path="/parking-records" element={<ParkingRecordPage />} />
          <Route path="/payments" element={<PaymentPage />} />
          <Route path="/reports" element={<ReportsPage />} />
        </Route>
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
