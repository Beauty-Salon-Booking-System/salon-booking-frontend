
import { Routes, Route, Navigate } from "react-router-dom";

// Layouts
import MainLayout from "./layouts/MainLayout";
import MainLayouts from "./layouts/home/MainLayouts.jsx";

// Auth Pages
import DesignLogin from "./pages/auth/Design-login.jsx";
import RegisterPage from "./pages/auth/Register-page.jsx";

// Dashboard Pages
import Dashboard from "./pages/dashboard/Dashboard.jsx";
import Receptionist from "./pages/dashboard/Receptionist.jsx";
import Appointment from "./pages/dashboard/Appointment.jsx";
import Customers from "./pages/dashboard/Customers.jsx";
import Staff from "./pages/dashboard/Staff.jsx";
import Package from "./pages/dashboard/Package.jsx";
import Invoices from "./pages/dashboard/Invoices.jsx";
import Payment from "./pages/dashboard/Payment.jsx";
import Analytics from "./pages/dashboard/Analytics.jsx";
import Help from "./pages/dashboard/Help.jsx";
import RevenueReport from "./pages/dashboard/Report.jsx";
import Services from "./pages/dashboard/Service.jsx";
import SettingsPage from "./pages/dashboard/Settings.jsx";

// Customer Pages
import BookVisit from "./pages/public/BookVisit.jsx";
import Myappointment from "./pages/public/Myappointment.jsx";
import Oursalon from "./pages/public/Oursalon.jsx";

// Route Guard
import RoleRoute from "./components/RoleRoute.jsx";

const ADMIN = ["admin"];
const RECEPTIONIST = ["receptionist"];
const STYLIST = ["stylist"];
const BOOK_MY_APPOINTMENTS = ["customer", "stylist"];

export default function App() {
  return (
    <Routes>

      {/* Default */}
      <Route path="/" element={<Navigate to="/book" replace />} />
      <Route path="/book-a-visit" element={<Navigate to="/book" replace />} />

      {/* Authentication */}
      <Route path="/login" element={<DesignLogin />} />
      <Route path="/register" element={<RegisterPage />} />

      {/* ================= ADMIN ================= */}
      <Route element={<RoleRoute allow={ADMIN} />}>
        <Route path="/dashboard" element={<MainLayout />}>
          <Route index element={<Dashboard />} />
          <Route path="receptionist" element={<Receptionist />} />
          <Route path="customers" element={<Customers />} />
          <Route path="Appointment" element={<Appointment />} />
          <Route path="staff" element={<Staff />} />
          <Route path="Package" element={<Package />} />
          <Route path="invoices" element={<Invoices />} />
          <Route path="Payment" element={<Payment />} />
          <Route path="Service" element={<Services />} />
          <Route path="Report" element={<RevenueReport />} />
          <Route path="analytics" element={<Analytics />} />
          <Route path="help" element={<Help />} />
          <Route path="Settings" element={<SettingsPage />} />
        </Route>
      </Route>

      {/* ================= RECEPTIONIST ================= */}
      <Route element={<RoleRoute allow={RECEPTIONIST} />}>
        <Route path="/receptionist" element={<MainLayout />}>
          <Route index element={<Receptionist />} />
          <Route path="Appointment" element={<Appointment />} />
          <Route path="customers" element={<Customers />} />
          <Route path="Payment" element={<Payment />} />
          <Route path="invoices" element={<Invoices />} />
          <Route path="Service" element={<Services />} />
          <Route path="staff" element={<Staff />} />
          <Route path="Report" element={<RevenueReport />} />
        </Route>
      </Route>

      {/* ================= STYLIST ================= */}
      <Route element={<RoleRoute allow={STYLIST} />}>
        <Route path="/stylist" element={<MainLayout />}>
          <Route index element={<Appointment />} />
          <Route path="Appointment" element={<Appointment />} />
          <Route path="my-appointments" element={<Myappointment />} />
          <Route path="Service" element={<Services />} />
        </Route>
      </Route>

      {/* ================= CUSTOMER (Browse allowed, booking action guarded) ================= */}
      <Route path="/book" element={<MainLayouts />}>
        <Route index element={<BookVisit />} />
        <Route path="Oursalon" element={<Oursalon />} />

        <Route element={<RoleRoute allow={BOOK_MY_APPOINTMENTS} />}>
          <Route path="my-appointments" element={<Myappointment />} />
        </Route>
      </Route>

      {/* Unknown URLs */}
      <Route path="*" element={<h1>Page Not Found</h1>} />

    </Routes>
  );
}
