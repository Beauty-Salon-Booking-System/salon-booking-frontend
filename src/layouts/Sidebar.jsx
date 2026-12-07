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

export default function Sidebar({ isOpen, onClose }) {
  const navigate = useNavigate();

  const handleLogout = () => {
    navigate('/login');
    onClose?.();
  };

  const linkClass = ({ isActive }) =>
    `flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium no-underline transition-colors ${
      isActive
        ? 'bg-[#F3E8E0] text-[#8E6244]'
        : 'text-[#6E6259] hover:bg-[#F7F3F0] hover:text-[#2C2520]'
    }`;

  const navItems = [
    { name: 'Dashboard', path: '/Dashboard', icon: FiGrid, end: true },
    { name: 'Receptionist', path: '/Dashboard/Receptionist', icon: FiHeadphones },
    { name: 'Appointments', path: '/Dashboard/Appointment', icon: FiCalendar },
    { name: 'Customers', path: '/Dashboard/Customers', icon: FiUsers },
    { name: 'Staff', path: '/Dashboard/Staff', icon: FiBriefcase },
    { name: 'Services', path: '/services', icon: FiScissors },
    { name: 'Packages', path: '/Dashboard/Package', icon: FiPackage },
    { name: 'Invoices', path: '/invoices', icon: FiFileText },
    { name: 'Payments', path: '/payments', icon: FiCreditCard },
    { name: 'Reports', path: '/reports', icon: FiBarChart2 },
    { name: 'Analytics', path: '/analytics', icon: FiTrendingUp },
  ];

  const bottomItems = [
    { name: 'Help', path: '/help', icon: FiHelpCircle },
    { name: 'Settings', path: '/settings', icon: FiSettings },
  ];

  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && (
        <div
          onClick={onClose}
          className="fixed inset-0 z-40 bg-black/40 lg:hidden"
        />
      )}

      {/* Sidebar */}
      <aside
        className={`
          fixed inset-y-0 left-0 z-50
          w-64 h-screen
          bg-[#FDFCFB]
          border-r border-[#EBE5DF]
          flex flex-col justify-between
          overflow-y-auto
          transition-transform duration-300 ease-in-out

          lg:sticky lg:top-0 lg:translate-x-0 lg:z-auto lg:shrink-0

          ${isOpen ? 'translate-x-0' : '-translate-x-full'}
        `}
      >

        <div>
          {/* Brand Logo */}
          <div className="h-20 px-6 flex items-center justify-between">

            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-[#A37B5C] text-white flex items-center justify-center font-semibold text-lg">
                B
              </div>

              <div>
                <h1 className="font-semibold text-[#2C2520] leading-tight">
                  Belle
                </h1>
                <p className="text-xs text-[#8C7E74]">
                  Salon Studio
                </p>
              </div>
            </div>

            {/* Close Button - Mobile */}
            <button
              onClick={onClose}
              className="lg:hidden p-2 rounded-lg hover:bg-[#F5F2EF]"
              aria-label="Close menu"
            >
              <FiX size={20} />
            </button>

          </div>

          {/* Main Navigation */}
          <nav className="px-4 mt-2 space-y-1">

            {navItems.map((item) => {
              const Icon = item.icon;

              return (
                <NavLink
                  key={item.name}
                  to={item.path}
                  end={item.end}
                  onClick={onClose}
                  className={linkClass}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  <span>{item.name}</span>
                </NavLink>
              );
            })}

          </nav>
        </div>

        {/* Bottom Navigation */}
        <div className="p-4 border-t border-[#EBE5DF] space-y-1 mt-10">

          {bottomItems.map((item) => {
            const Icon = item.icon;

            return (
              <NavLink
                key={item.name}
                to={item.path}
                onClick={onClose}
                className={linkClass}
              >
                <Icon className="w-4 h-4 shrink-0" />
                <span>{item.name}</span>
              </NavLink>
            );
          })}

          {/* Logout */}
          <button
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
