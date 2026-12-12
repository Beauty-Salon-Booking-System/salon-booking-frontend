import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';

import MainLayout from './layouts/MainLayout';

// Main Pages
import Dashboard from './pages/dashboard/Dashboard.jsx';
import Receptionist from './pages/dashboard/Receptionist.jsx';
import Appointment from './pages/dashboard/Appointment.jsx';
import Customers from './pages/dashboard/Customers.jsx';
import Staff from './pages/dashboard/Staff.jsx';
import Package from './pages/dashboard/Package.jsx';
import Invoices from './pages/dashboard/Invoices.jsx';
import Payment from './pages/dashboard/Payment.jsx';

// Auth Pages
import DesignLogin from './pages/auth/Design-login.jsx';
import RegisterPage from './pages/auth/Register-page.jsx';

export default function App() {
  return (
    <Routes>
      {/* Default Page */}
      <Route path="/" element={<Navigate to="/login" replace />} />

      {/* Authentication Routes */}
      <Route path="/login" element={<DesignLogin />} />
      <Route path="/register" element={<RegisterPage />} />

      {/* Dashboard Layout */}
      <Route path="/dashboard" element={<MainLayout />}>
        {/* Dashboard */}
        <Route index element={<Dashboard />} />
        <Route path="Dashboard" element={<Dashboard />} />

        {/* Receptionist */}
        <Route path="Receptionist" element={<Receptionist />} />

        {/* Appointments */}
        <Route path="Appointment" element={<Appointment />} />

        {/* Customers */}
        <Route path="Customers" element={<Customers />} />
        <Route path="customers" element={<Customers />} />

        {/* Staff */}
        <Route path="Staff" element={<Staff />} />

        {/* Services */}
        <Route path="services" element={<h1>Services Page</h1>} />

        {/* Packages */}
        <Route path="Package" element={<Package />} />

        {/* Invoices */}
        <Route path="Invoices" element={<Invoices />} />

        {/* Payments */}
        <Route path="Payment" element={<Payment />} />

        {/* Reports & Analytics */}
        <Route path="reports" element={<h1>Reports Page</h1>} />
        <Route path="analytics" element={<h1>Analytics Page</h1>} />

        {/* Help & Settings */}
        <Route path="help" element={<h1>Help Page</h1>} />
        <Route path="settings" element={<h1>Settings Page</h1>} />
      </Route>

      {/* Fallback Route */}
      <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
  );
}