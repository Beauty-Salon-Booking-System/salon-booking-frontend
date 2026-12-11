
import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';

import MainLayout from './layouts/MainLayout';

// Main Pages
import Dashboard from './pages/dashboard/Dashboard.jsx';
import Receptionist from './pages/dashboard/Receptionist.jsx';
import Appointment from './pages/dashboard/Appointment.jsx';
import Customers from './pages/dashboard/Customers.jsx';

import CompleteEmail from './pages/auth/CompleteEmail.jsx';

// Auth Pages
import DesignLogin from './pages/auth/Design-login.jsx';
import RegisterPage from './pages/auth/Register-page.jsx';
import Package from './pages/dashboard/Package.jsx';
import Invoices from './pages/dashboard/Invoices.jsx';


//
import OAuthCallback from './pages/auth/OAuthCallback.jsx';

//
import Staff from './pages/dashboard/Staff.jsx';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* Default Page */}
        <Route path="/" element={<Navigate to="/login" replace />} />

        {/* Authentication Routes */}
        <Route path="/login" element={<DesignLogin />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/complete-email" element={<CompleteEmail />} />
        
        {/* facebook and google */}
        <Route path="/oauth/callback" element={<OAuthCallback/>} />

        {/* Dashboard Layout */}
        <Route path="/dashboard" element={<MainLayout />}>

          {/* Dashboard */}
          <Route index element={<Dashboard />} />

          {/* Receptionist */}
          <Route path="Receptionist" element={<Receptionist />} />

          {/* Customers */}
          <Route path="Customers" element={<Customers/>}/>

          {/* Other Pages - Temporary */}
          <Route path="Appointment" element={<Appointment />} />
          
          <Route path="Staff" element={<Staff/>} />
          <Route path="services" element={<h1>Services Page</h1>} />
          <Route path="Package" element={<Package/>} />
          <Route path="Invoices" element={<Invoices/>} />
          <Route path="payments" element={<h1>Payments Page</h1>} />
          <Route path="reports" element={<h1>Reports Page</h1>} />
          <Route path="analytics" element={<h1>Analytics Page</h1>} />
          <Route path="help" element={<h1>Help Page</h1>} />
          <Route path="settings" element={<h1>Settings Page</h1>} />

        </Route>

      </Routes>
    </BrowserRouter>
  );
}
