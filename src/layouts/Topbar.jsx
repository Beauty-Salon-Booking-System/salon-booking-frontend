import React from 'react';

import {
  FiSearch,
  FiBell,
  FiMail,
  FiChevronDown,
  FiMenu,
} from 'react-icons/fi';

export default function Topbar({ onMenuClick }) {
  return (
    <header className="h-16 sm:h-20 bg-[#FDFCFB] border-b border-[#EBE5DF] px-3 sm:px-5 lg:px-8 flex items-center justify-between gap-3 sticky top-0 z-30">

      {/* Left Section */}
      <div className="flex items-center gap-3 flex-1 min-w-0">

        {/* Hamburger Menu */}
        <button
          onClick={onMenuClick}
          className="lg:hidden shrink-0 p-2 text-[#5E534B] hover:bg-[#F5F2EF] rounded-lg transition-colors"
          aria-label="Open menu"
        >
          <FiMenu className="w-6 h-6" />
        </button>

        {/* Search Bar */}
        <div className="relative w-full max-w-md">

          <FiSearch className="w-4 h-4 text-[#9C8F86] absolute left-3.5 top-1/2 -translate-y-1/2" />

          <input
            type="text"
            placeholder="Search anything..."
            className="w-full pl-10 pr-3 py-2 bg-[#F5F2EF] border border-transparent focus:border-[#D9CFC7] focus:bg-white rounded-xl text-sm text-[#2C2520] placeholder-[#9C8F86] outline-none transition-all"
          />

        </div>

      </div>

      {/* Right Section */}
      <div className="flex items-center gap-1 sm:gap-3 lg:gap-5 shrink-0">

        {/* Notification */}
        <button
          className="relative p-2 text-[#5E534B] hover:bg-[#F5F2EF] rounded-full transition-colors"
          aria-label="Notifications"
        >
          <FiBell className="w-5 h-5" />

          <span className="w-2 h-2 bg-red-500 rounded-full absolute top-2 right-2" />
        </button>

        {/* Mail */}
        <button
          className="hidden sm:block p-2 text-[#5E534B] hover:bg-[#F5F2EF] rounded-full transition-colors"
          aria-label="Messages"
        >
          <FiMail className="w-5 h-5" />
        </button>

        {/* Divider */}
        <div className="hidden sm:block h-6 w-px bg-[#EBE5DF]" />

        {/* User Profile */}
        <button className="flex items-center gap-2 sm:gap-3 cursor-pointer">

          <img
            src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&q=80"
            alt="Admin"
            className="w-8 h-8 sm:w-9 sm:h-9 rounded-full object-cover border border-[#EBE5DF]"
          />

          <div className="hidden sm:block text-left">
            <p className="text-sm font-semibold text-[#2C2520] leading-tight">
              Admin
            </p>
            <p className="text-xs text-[#8C7E74]">
              Super Admin
            </p>
          </div>

          <FiChevronDown className="hidden sm:block w-4 h-4 text-[#8C7E74]" />

        </button>

      </div>

    </header>
  );
}