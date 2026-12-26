import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import {
  FiGrid,
  FiHeadphones,
  FiCalendar,
  FiUsers,
  FiBriefcase,
  FiScissors,
  FiPackage,
  FiFileText,
  FiCreditCard,
  FiBarChart2,
  FiTrendingUp,
  FiHelpCircle,
  FiSettings,
  FiLogOut,
  FiX,
} from 'react-icons/fi';
<<<<<<< HEAD
=======
import { clearAuth, getStoredUser } from '../utils/auth';
>>>>>>> fetchapi

export default function Sidebar({ isOpen = false, onClose }) {
  const navigate = useNavigate();

  const isAdmin = role === 'admin';
  const canAccessReceptionist = role === 'admin' || role === 'receptionist';
  const canAccessAppointments = ['admin', 'receptionist', 'stylist', 'customer'].includes(role);

  const handleLogout = () => {
    if (onClose) onClose();
    navigate('/login');
  };

  const handleLinkClick = () => {
    if (onClose) onClose();
  };

  const linkClass = ({ isActive }) =>
    `flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium no-underline transition-colors ${
      isActive
        ? 'bg-[#F3E8E0] text-[#8E6244]'
        : 'text-[#6E6259] hover:bg-[#F7F3F0] hover:text-[#2C2520]'
    }`;

  return (
    <>
      {/* Backdrop សម្រាប់ Mobile & Tablet (< lg) */}
      {isOpen && (
        <div
          onClick={onClose}
          className="fixed inset-0 z-40 bg-black/30 lg:hidden"
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 w-64 sm:w-72 lg:w-64 bg-[#FDFCFB] border-r border-[#EBE5DF] flex flex-col justify-between shrink-0 overflow-y-auto transition-transform duration-200 ease-in-out lg:sticky lg:top-0 lg:h-screen lg:translate-x-0 ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div>
          {/* Brand Logo */}
          <div className="h-16 sm:h-20 px-4 sm:px-6 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-[#A37B5C] text-white flex items-center justify-center font-semibold text-lg shrink-0">
                B
              </div>
              <div>
                <h1 className="font-semibold text-[#2C2520] leading-tight">Belle</h1>
                <p className="text-xs text-[#8C7E74]">Salon Studio</p>
              </div>
            </div>

            {/* ប៊ូតុងបិទលើ Mobile & Tablet */}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close menu"
              className="lg:hidden p-1.5 rounded-lg text-[#6E6259] hover:bg-[#F7F3F0] hover:text-[#2C2520] transition-colors"
            >
              <FiX className="w-5 h-5" />
            </button>
          </div>

          {/* Main Navigation - Direct NavLinks */}
          <nav className="px-3 sm:px-4 mt-2 space-y-1">
<<<<<<< HEAD
            <NavLink to="/Dashboard" end className={linkClass} onClick={handleLinkClick}>
              <FiGrid className="w-4 h-4 shrink-0" />
              <span>Dashboard</span>
            </NavLink>

            <NavLink to="/Dashboard/Receptionist" className={linkClass} onClick={handleLinkClick}>
              <FiHeadphones className="w-4 h-4 shrink-0" />
              <span>Receptionist</span>
            </NavLink>

            <NavLink to="/Dashboard/Appointment" className={linkClass} onClick={handleLinkClick}>
              <FiCalendar className="w-4 h-4 shrink-0" />
              <span>Appointments</span>
            </NavLink>

            <NavLink to="/dashboard/customers" className={linkClass} onClick={handleLinkClick}>
              <FiUsers className="w-4 h-4 shrink-0" />
              <span>Customers</span>
            </NavLink>

            <NavLink to="/dashboard/Invoices" className={linkClass} onClick={handleLinkClick}>
              <FiFileText className="w-4 h-4 shrink-0" />
              <span>Invoices</span>
            </NavLink>

            <NavLink to="/Dashboard/Staff" className={linkClass} onClick={handleLinkClick}>
              <FiBriefcase className="w-4 h-4 shrink-0" />
              <span>Staff</span>
            </NavLink>

            <NavLink to="/services" className={linkClass} onClick={handleLinkClick}>
              <FiScissors className="w-4 h-4 shrink-0" />
              <span>Services</span>
            </NavLink>

            <NavLink to="/Dashboard/Package" className={linkClass} onClick={handleLinkClick}>
              <FiPackage className="w-4 h-4 shrink-0" />
              <span>Packages</span>
            </NavLink>

            <NavLink to="/Dashboard/Payment" className={linkClass} onClick={handleLinkClick}>
              <FiCreditCard className="w-4 h-4 shrink-0" />
              <span>Payments</span>
            </NavLink>

            <NavLink to="/reports" className={linkClass} onClick={handleLinkClick}>
              <FiBarChart2 className="w-4 h-4 shrink-0" />
              <span>Reports</span>
            </NavLink>

            <NavLink to="/analytics" className={linkClass} onClick={handleLinkClick}>
              <FiTrendingUp className="w-4 h-4 shrink-0" />
              <span>Analytics</span>
            </NavLink>
=======
            {isAdmin && (
              <NavLink to="/dashboard" end className={linkClass} onClick={handleLinkClick}>
                <FiGrid className="w-4 h-4 shrink-0" />
                <span>Dashboard</span>
              </NavLink>
            )}

            {canAccessReceptionist && (
              <NavLink to="/receptionist" className={linkClass} onClick={handleLinkClick}>
                <FiHeadphones className="w-4 h-4 shrink-0" />
                <span>Receptionist</span>
              </NavLink>
            )}

            {canAccessAppointments && (
              <NavLink to="/dashboard/Appointment" className={linkClass} onClick={handleLinkClick}>
                <FiCalendar className="w-4 h-4 shrink-0" />
                <span>Appointments</span>
              </NavLink>
            )}

            {isAdmin && (
              <>
                <NavLink to="/dashboard/Customers" className={linkClass} onClick={handleLinkClick}>
                  <FiUsers className="w-4 h-4 shrink-0" />
                  <span>Customers</span>
                </NavLink>

                <NavLink to="/dashboard/Invoices" className={linkClass} onClick={handleLinkClick}>
                  <FiFileText className="w-4 h-4 shrink-0" />
                  <span>Invoices</span>
                </NavLink>

                <NavLink to="/Dashboard/Staff" className={linkClass} onClick={handleLinkClick}>
                  <FiBriefcase className="w-4 h-4 shrink-0" />
                  <span>Staff</span>
                </NavLink>

                <NavLink to="/dashboard/Service" className={linkClass} onClick={handleLinkClick}>
                  <FiScissors className="w-4 h-4 shrink-0" />
                  <span>Services</span>
                </NavLink>

                <NavLink to="/Dashboard/Package" className={linkClass} onClick={handleLinkClick}>
                  <FiPackage className="w-4 h-4 shrink-0" />
                  <span>Packages</span>
                </NavLink>

                <NavLink to="/dashboard/Payment" className={linkClass} onClick={handleLinkClick}>
                  <FiCreditCard className="w-4 h-4 shrink-0" />
                  <span>Payments</span>
                </NavLink>

                <NavLink to="/dashboard/Report" className={linkClass} onClick={handleLinkClick}>
                  <FiBarChart2 className="w-4 h-4 shrink-0" />
                  <span>Reports</span>
                </NavLink>

                <NavLink to="/dashboard/analytics" className={linkClass} onClick={handleLinkClick}>
                  <FiTrendingUp className="w-4 h-4 shrink-0" />
                  <span>Analytics</span>
                </NavLink>
              </>
            )}
>>>>>>> fetchapi
          </nav>
        </div>

        {/* Bottom Navigation - Direct NavLinks */}
        <div className="p-3 sm:p-4 border-t border-[#EBE5DF] space-y-1 mt-8 sm:mt-10">
<<<<<<< HEAD
          <NavLink to="/dashboard/Help" className={linkClass} onClick={handleLinkClick}>
            <FiHelpCircle className="w-4 h-4 shrink-0" />
            <span>Help</span>
          </NavLink>

          <NavLink to="/settings" className={linkClass} onClick={handleLinkClick}>
            <FiSettings className="w-4 h-4 shrink-0" />
            <span>Settings</span>
          </NavLink>
=======
          {isAdmin && (
            <>
              <NavLink to="/dashboard/help" className={linkClass} onClick={handleLinkClick}>
                <FiHelpCircle className="w-4 h-4 shrink-0" />
                <span>Help</span>
              </NavLink>

              <NavLink to="/dashboard/settings" className={linkClass} onClick={handleLinkClick}>
                <FiSettings className="w-4 h-4 shrink-0" />
                <span>Settings</span>
              </NavLink>
            </>
          )}
>>>>>>> fetchapi

          <button
            type="button"
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium text-[#6E6259] hover:bg-[#F7F3F0] hover:text-[#2C2520] transition-colors"
          >
            <FiLogOut className="w-4 h-4 shrink-0" />
            <span>Logout</span>
          </button>
        </div>
      </aside>
    </>
  );
}