import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';

// Layouts
import MainLayout from './layouts/MainLayout';
import MainLayouts from './layouts/home/MainLayouts.jsx';

// Auth Pages
import DesignLogin from './pages/auth/Design-login.jsx';
import RegisterPage from './pages/auth/Register-page.jsx';

// Dashboard Pages
import Dashboard from './pages/dashboard/Dashboard.jsx';
import Receptionist from './pages/dashboard/Receptionist.jsx';
import Appointment from './pages/dashboard/Appointment.jsx';
import Customers from './pages/dashboard/Customers.jsx';
import Staff from './pages/dashboard/Staff.jsx';
import Package from './pages/dashboard/Package.jsx';
import Invoices from './pages/dashboard/Invoices.jsx';
import Settings from './pages/dashboard/Settings.jsx';

// Customer Booking Pages
import BookVisit from './pages/public/BookVisit.jsx';
import Myappointment from './pages/public/Myappointment.jsx';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Default Page */}
        <Route path="/" element={<Navigate to="/login" replace />} />
        <Route path="/settings" element={<Navigate to="/dashboard/settings" replace />} />

        {/* Authentication Routes */}
        <Route path="/login" element={<DesignLogin />} />
        <Route path="/register" element={<RegisterPage />} />

        {/* Dashboard Layout */}
        <Route path="/dashboard" element={<MainLayout />}>
          <Route index element={<Dashboard />} />
          <Route path="Receptionist" element={<Receptionist />} />
          <Route path="Customers" element={<Customers />} />
          <Route path="Appointment" element={<Appointment />} />
          <Route path="Staff" element={<Staff />} />
          <Route path="Package" element={<Package />} />
          <Route path="Invoices" element={<Invoices />} />
          <Route path="settings" element={<Settings />} />
          
          {/* Temporary Pages */}
          <Route path="services" element={<h1>Services Page</h1>} />
          <Route path="payments" element={<h1>Payments Page</h1>} />
          <Route path="reports" element={<h1>Reports Page</h1>} />
          <Route path="analytics" element={<h1>Analytics Page</h1>} />
          <Route path="help" element={<h1>Help Page</h1>} />
        </Route>

        
        {/* Customer Booking Layout */}
        <Route path="/book" element={<MainLayouts />}>
          <Route index element={<BookVisit />} />
          <Route path="my-appointments" element={<Myappointment />} />
        </Route>

        {/* Unknown URLs */}
        <Route path="*" element={<h1>Page Not Found</h1>} />
      </Routes>


    </BrowserRouter>
  );
}