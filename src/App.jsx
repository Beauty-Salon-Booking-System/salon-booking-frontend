import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import MainLayout from './layouts/MainLayout';
import DesignLogin from './pages/auth/Design-login.jsx'
import RegisterPage from './pages/auth/Register-page.jsx'

// Import your created page files here
import Dashboard from './pages/Dashboard';
import Receptionist from './pages/Receptionist';
// import Appointments from './pages/Appointments';
// import Customers from './pages/Customers';
// import Staff from './pages/Staff';
// import Services from './pages/Services';
// import Packages from './pages/Packages';
// import Invoices from './pages/Invoices';
// import Payments from './pages/Payments';
// import Reports from './pages/Reports';
// import Analytics from './pages/Analytics';
// import Help from './pages/Help';
// import Settings from './pages/Settings';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<DesignLogin />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/" element={<MainLayout />}>
          <Route index element={<Dashboard />} />
          <Route path="receptionist" element={<Receptionist />} />
          {/* {<Route path="appointments" element={<Appointments />} />
          <Route path="customers" element={<Customers />} />
          <Route path="staff" element={<Staff />} />
          <Route path="services" element={<Services />} />
          <Route path="packages" element={<Packages />} />
          <Route path="invoices" element={<Invoices />} />
          <Route path="payments" element={<Payments />} />
          <Route path="reports" element={<Reports />} />
          <Route path="analytics" element={<Analytics />} />
          <Route path="help" element={<Help />} />
          <Route path="settings" element={<Settings />} /> */}
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
