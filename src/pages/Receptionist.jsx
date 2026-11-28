import React from 'react'

function Receptionist() {
  const formattedDate = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    month: "short",
    day: "numeric",
    year: "numeric",
  });

  return (
    <div className="space-y-6 p-6">
      {/* Page Header */}
        <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
            <h1 className="text-2xl font-bold tracking-tight text-stone-900">
            Receptionist Desk
          </h1>
          <span className="text-sm text-stone-600">
            Front-desk client check-in, walk-in queue, and chair readiness
          </span>
        </div>

        <span className="rounded-xl border border-stone-200 bg-white px-4 py-2 text-sm font-medium text-stone-800 shadow-2xs">
          {formattedDate}
        </span>
      </div>

      {/* Customer & Appointment content goes here */}
    </div>
  );
}

export default Receptionist;
