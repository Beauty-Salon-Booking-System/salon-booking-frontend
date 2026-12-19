
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';

// Layouts
import MainLayout from './layouts/MainLayout';
import MainLayouts from './layouts/home/MainLayouts.jsx';

// Auth Pages
import DesignLogin from './pages/auth/Design-login.jsx';
import RegisterPage from './pages/auth/Register-page.jsx';
import OAuthCallback from './pages/auth/OAuthCallback.jsx';
import CompleteEmail from './pages/auth/CompleteEmail.jsx';

// Dashboard Pages
import Dashboard from './pages/dashboard/Dashboard.jsx';
import Receptionist from './pages/dashboard/Receptionist.jsx';
import Appointment from './pages/dashboard/Appointment.jsx';
import Customers from './pages/dashboard/Customers.jsx';
import Staff from './pages/dashboard/Staff.jsx';
import Package from './pages/dashboard/Package.jsx';
import Invoices from './pages/dashboard/Invoices.jsx';
import Payment from './pages/dashboard/Payment.jsx';

// Customer Booking Pages
import BookVisit from './pages/public/BookVisit.jsx';
import Myappointment from './pages/public/Myappointment.jsx';

// Route guards
import RoleRoute from './components/RoleRoute.jsx';

const ALL_ROLES = ['admin', 'receptionist', 'stylist', 'customer'];
const STAFF_ROLES = ['admin', 'receptionist'];

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Default Page */}
        <Route path="/" element={<Navigate to="/book" replace />} />
        <Route path="/settings" element={<Navigate to="/dashboard/settings" replace />} />

        {/* Public Authentication Routes */}
        <Route path="/login" element={<DesignLogin />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/oauth/callback" element={<OAuthCallback />} />
        <Route path="/complete-email" element={<CompleteEmail />} />

        {/* Admin-only Dashboard Layout */}
        <Route element={<RoleRoute allow={['admin']} />}>
          <Route path="/dashboard" element={<MainLayout />}>
            <Route index element={<Dashboard />} />
            <Route path="Receptionist" element={<Receptionist />} />
            <Route path="Customers" element={<Customers />} />
            <Route path="Appointment" element={<Appointment />} />
            <Route path="Staff" element={<Staff />} />
            <Route path="Package" element={<Package />} />
            <Route path="Invoices" element={<Invoices />} />

            {/* Temporary Pages */}
            <Route path="services" element={<h1>Services Page</h1>} />
            <Route path="Payment" element={<Payment />} />
            <Route path="reports" element={<h1>Reports Page</h1>} />
            <Route path="analytics" element={<h1>Analytics Page</h1>} />
            <Route path="help" element={<h1>Help Page</h1>} />
            <Route path="settings" element={<h1>Settings Page</h1>} />
          </Route>
        </Route>

        {/* Receptionist Pages */}
        <Route element={<RoleRoute allow={STAFF_ROLES} />}>
          <Route path="/receptionist" element={<MainLayout />}>
            <Route index element={<Receptionist />} />
          </Route>
        </Route>

        {/* Shared Pages */}
        <Route element={<RoleRoute allow={ALL_ROLES} />}>
          <Route path="/book" element={<MainLayouts />}>
            <Route index element={<BookVisit />} />
            <Route path="my-appointments" element={<Myappointment />} />
          </Route>
        </Route>

        {/* Unknown URLs */}
        <Route path="*" element={<h1>Page Not Found</h1>} />
      </Routes>
    </BrowserRouter>
  );
}
