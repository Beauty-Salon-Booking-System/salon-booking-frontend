import React from 'react';
import { NavLink } from 'react-router-dom';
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
} from 'react-icons/fi';

export default function Sidebar() {
  const linkClass = ({ isActive }) =>
    `flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors ${
      isActive
        ? 'bg-[#F3E8E0] text-[#8E6244]'
        : 'text-[#6E6259] hover:bg-[#F7F3F0] hover:text-[#2C2520]'
    }`;

  return (
    <aside className="w-64 bg-[#FDFCFB] border-r border-[#EBE5DF] flex flex-col justify-between shrink-0">
      <div>
        {/* Brand Logo */}
        <div className="h-20 px-6 flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-[#A37B5C] text-white flex items-center justify-center font-semibold text-lg">
            B
          </div>
          <div>
            <h1 className="font-semibold text-[#2C2520] leading-tight">Belle</h1>
            <p className="text-xs text-[#8C7E74]">Salon Studio</p>
          </div>
        </div>

        {/* Main Navigation - Direct Links */}
        <nav className="px-4 mt-2 space-y-1">
          <NavLink to="/" end className={linkClass}>
            <FiGrid className="w-4 h-4" />
            <span>Dashboard</span>
          </NavLink>

          <NavLink to="/receptionist" className={linkClass}>
            <FiHeadphones className="w-4 h-4" />
            <span>Receptionist</span>
          </NavLink>

          <NavLink to="/appointments" className={linkClass}>
            <FiCalendar className="w-4 h-4" />
            <span>Appointments</span>
          </NavLink>

          <NavLink to="/customers" className={linkClass}>
            <FiUsers className="w-4 h-4" />
            <span>Customers</span>
          </NavLink>

          <NavLink to="/staff" className={linkClass}>
            <FiBriefcase className="w-4 h-4" />
            <span>Staff</span>
          </NavLink>

          <NavLink to="/services" className={linkClass}>
            <FiScissors className="w-4 h-4" />
            <span>Services</span>
          </NavLink>

          <NavLink to="/packages" className={linkClass}>
            <FiPackage className="w-4 h-4" />
            <span>Packages</span>
          </NavLink>

          <NavLink to="/invoices" className={linkClass}>
            <FiFileText className="w-4 h-4" />
            <span>Invoices</span>
          </NavLink>

          <NavLink to="/payments" className={linkClass}>
            <FiCreditCard className="w-4 h-4" />
            <span>Payments</span>
          </NavLink>

          <NavLink to="/reports" className={linkClass}>
            <FiBarChart2 className="w-4 h-4" />
            <span>Reports</span>
          </NavLink>

          <NavLink to="/analytics" className={linkClass}>
            <FiTrendingUp className="w-4 h-4" />
            <span>Analytics</span>
          </NavLink>
        </nav>
      </div>

      {/* Bottom Navigation - Direct Links */}
      <div className="p-4 border-t border-[#EBE5DF] space-y-1">
        <NavLink to="/help" className={linkClass}>
          <FiHelpCircle className="w-4 h-4" />
          <span>Help</span>
        </NavLink>

        <NavLink to="/settings" className={linkClass}>
          <FiSettings className="w-4 h-4" />
          <span>Settings</span>
        </NavLink>

        <button
          onClick={() => console.log('Logout clicked')}
          className="w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium text-[#6E6259] hover:bg-[#F7F3F0] hover:text-[#2C2520] transition-colors"
        >
          <FiLogOut className="w-4 h-4" />
          <span>Logout</span>
        </button>
      </div>
    </aside>
  );
}