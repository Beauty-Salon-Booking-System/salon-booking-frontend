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
import { clearAuth, getStoredUser } from '../utils/auth';

const ALL_ROLES = ['admin', 'receptionist', 'stylist', 'customer'];

const NAV_LINKS = [
  { label: 'Dashboard', to: '/dashboard', roles: ['admin'], icon: FiGrid },
  { label: 'Receptionist', to: '/receptionist', roles: ['admin', 'receptionist'], icon: FiHeadphones },
  { label: 'Appointments', to: '/book/my-appointments', roles: ALL_ROLES, icon: FiCalendar },
  { label: 'Customers', to: '/dashboard/Customers', roles: ['admin'], icon: FiUsers },
  { label: 'Invoices', to: '/dashboard/Invoices', roles: ['admin'], icon: FiFileText },
  { label: 'Staff', to: '/Dashboard/Staff', roles: ['admin'], icon: FiBriefcase },
  { label: 'Services', to: '/dashboard/services', roles: ['admin'], icon: FiScissors },
  { label: 'Packages', to: '/Dashboard/Package', roles: ['admin'], icon: FiPackage },
  { label: 'Payments', to: '/dashboard/payments', roles: ['admin'], icon: FiCreditCard },
  { label: 'Reports', to: '/dashboard/reports', roles: ['admin'], icon: FiBarChart2 },
  { label: 'Analytics', to: '/dashboard/analytics', roles: ['admin'], icon: FiTrendingUp },
];

const BOTTOM_LINKS = [
  { label: 'Help', to: '/dashboard/help', roles: ['admin'], icon: FiHelpCircle },
  { label: 'Settings', to: '/dashboard/settings', roles: ['admin'], icon: FiSettings },
];

export default function Sidebar({ isOpen = false, onClose }) {
  const navigate = useNavigate();
  const role = getStoredUser()?.role;

  const handleLogout = () => {
    clearAuth();
    if (onClose) onClose();
    navigate('/login', { replace: true });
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

  const renderLink = ({ label, to, icon: Icon }) => (
    <NavLink key={label} to={to} className={linkClass} onClick={handleLinkClick}>
      <Icon className="w-4 h-4 shrink-0" />
      <span>{label}</span>
    </NavLink>
  );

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

          {/* Main Navigation - Direct Links */}
          <nav className="px-3 sm:px-4 mt-2 space-y-1">
            {NAV_LINKS.filter((link) => link.roles.includes(role)).map(renderLink)}
          </nav>
        </div>

        {/* Bottom Navigation - Direct Links */}
        <div className="p-3 sm:p-4 border-t border-[#EBE5DF] space-y-1 mt-8 sm:mt-10">
          {BOTTOM_LINKS.filter((link) => link.roles.includes(role)).map(renderLink)}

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
