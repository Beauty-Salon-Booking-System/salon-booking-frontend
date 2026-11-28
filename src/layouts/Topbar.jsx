import React from 'react';
import { FiSearch, FiBell, FiMail, FiChevronDown } from 'react-icons/fi';

export default function Topbar() {
  return (
    <header className="h-20 bg-[#FDFCFB] border-b border-[#EBE5DF] px-6 lg:px-8 flex items-center justify-between">
      {/* Search Bar */}
      <div className="relative w-full max-w-md">
        <FiSearch className="w-4 h-4 text-[#9C8F86] absolute left-3.5 top-1/2 -translate-y-1/2" />
        <input
          type="text"
          placeholder="Search anything..."
          className="w-full pl-10 pr-4 py-2 bg-[#F5F2EF] border border-transparent focus:border-[#D9CFC7] focus:bg-white rounded-xl text-sm text-[#2C2520] placeholder-[#9C8F86] outline-none transition-all"
        />
      </div>

      {/* Right Icons & Profile */}
      <div className="flex items-center gap-5">
        <button className="relative p-2 text-[#5E534B] hover:bg-[#F5F2EF] rounded-full transition-colors">
          <FiBell className="w-5 h-5" />
          <span className="w-2 h-2 bg-red-500 rounded-full absolute top-2 right-2"></span>
        </button>

        <button className="p-2 text-[#5E534B] hover:bg-[#F5F2EF] rounded-full transition-colors">
          <FiMail className="w-5 h-5" />
        </button>

        <div className="h-6 w-px bg-[#EBE5DF]"></div>

        {/* User Profile */}
        <div className="flex items-center gap-3 cursor-pointer">
          <img
            src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&q=80"
            alt="Admin"
            className="w-9 h-9 rounded-full object-cover border border-[#EBE5DF]"
          />
          <div className="hidden sm:block text-left">
            <p className="text-sm font-semibold text-[#2C2520] leading-tight">Admin</p>
            <p className="text-xs text-[#8C7E74]">Super Admin</p>
          </div>
          <FiChevronDown className="w-4 h-4 text-[#8C7E74]" />
        </div>
      </div>
    </header>
  );
}