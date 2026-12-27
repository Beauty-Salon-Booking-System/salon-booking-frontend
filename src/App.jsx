import { Routes, Route, Navigate } from 'react-router-dom'

// Layouts
import MainLayout from './layouts/MainLayout'
import MainLayouts from './layouts/home/MainLayouts.jsx'

// Auth Pages
import DesignLogin from './pages/auth/Design-login.jsx'
import RegisterPage from './pages/auth/Register-page.jsx'
// import OAuthCallback from './pages/auth/OAuthCallback.jsx'
// import CompleteEmail from './pages/auth/CompleteEmail.jsx'

// Dashboard Pages
import Dashboard from './pages/dashboard/Dashboard.jsx'
import Receptionist from './pages/dashboard/Receptionist.jsx'
import Appointment from './pages/dashboard/Appointment.jsx'
import Customers from './pages/dashboard/Customers.jsx'
import Staff from './pages/dashboard/Staff.jsx'
import Package from './pages/dashboard/Package.jsx'
import Invoices from './pages/dashboard/Invoices.jsx'
import Payment from './pages/dashboard/Payment.jsx'
import Analytics from './pages/dashboard/Analytics.jsx'
import Help from './pages/dashboard/Help.jsx'

// Customer Booking Pages
import BookVisit from './pages/public/BookVisit.jsx'
import Myappointment from './pages/public/Myappointment.jsx'

// Route guards
import RoleRoute from './components/RoleRoute.jsx'
import RevenueReport from './pages/dashboard/Report.jsx'
import Services from './pages/dashboard/Service.jsx'
import SettingsPage from './pages/dashboard/Settings.jsx'
import Oursalon from './pages/public/Oursalon.jsx'

const ALL_ROLES = ['admin', 'receptionist', 'stylist', 'customer']
const STAFF_ROLES = ['admin', 'receptionist']

export default function App() {
  return (
    <Routes>
      {/* Default Page */}
      <Route path="/" element={<Navigate to="/book" replace />} />
      <Route path="/settings" element={<Navigate to="/dashboard/settings" replace />} />

      {/* Public Authentication Routes */}
      <Route path="/login" element={<DesignLogin />} />
      <Route path="/register" element={<RegisterPage />} />
      {/* <Route path="/oauth/callback" element={<OAuthCallback />} />
      <Route path="/complete-email" element={<CompleteEmail />} /> */}

      {/* Admin-only Dashboard Layout */}
      <Route element={<RoleRoute allow={['admin']} />}>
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
          <Route path="Settings" element={<SettingsPage/>} />
        </Route>
      </Route>

      {/* Receptionist Pages */}
      <Route element={<RoleRoute allow={STAFF_ROLES} />}>
        <Route path="/receptionist" element={<MainLayout />}>
          <Route index element={<Receptionist />} />
        </Route>
      </Route>

      {/* Customer Booking Homepage (Public) */}
      {/* Customer Booking Homepage (Public) + Protected Sub-routes */}
      <Route path="/book" element={<MainLayouts />}>
        <Route index element={<BookVisit />} />
        <Route element={<RoleRoute allow={ALL_ROLES} />}>
          <Route path="my-appointments" element={<Myappointment />} />
          <Route path='Oursalon' element={<Oursalon/>}/>
        </Route>
      </Route>
      {/* Unknown URLs */}
      <Route path="*" element={<h1>Page Not Found</h1>} />
    </Routes>
  )
}