import React, { useState } from 'react';
import { Outlet } from 'react-router-dom';

import Sidebar from './Sidebar';
import Topbar from './Topbar';

export default function MainLayout() {
  const [isOpen, setIsOpen] = useState(false);

  const handleMenuClick = () => {
    setIsOpen(!isOpen);
  };

  const handleClose = () => {
    setIsOpen(false);
  };

  return (
    <div className="flex min-h-screen bg-[#F7F7F7]">

      {/* Sidebar */}
      <Sidebar
        isOpen={isOpen}
        onClose={handleClose}
      />

      {/* Main Content */}
      <div className="flex-1 min-w-0 flex flex-col">

        {/* Topbar */}
        <Topbar
          onMenuClick={handleMenuClick}
        />

        {/* Page Content */}
        <main className="flex-1 min-w-0 w-full">
          <Outlet />
        </main>

      </div>

    </div>
  );
}