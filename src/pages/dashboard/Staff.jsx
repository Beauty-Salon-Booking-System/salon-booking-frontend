import React from "react";

const staff = [
  { name: "Jessica", role: "Senior Hair Stylist", bookings: 6, status: "On Shift" },
  { name: "Sophia", role: "Master Colorist", bookings: 5, status: "On Shift" },
  { name: "Mia", role: "Lead Esthetician", bookings: 4, status: "On Shift" },
  { name: "Emily", role: "Nail Artist", bookings: 5, status: "On Shift" },
];

const UserPlusIcon = () => (
  <svg
    className="h-4 w-4"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
    <circle cx="9" cy="7" r="4" />
    <path d="M19 8v6M22 11h-6" />
  </svg>
);

function StaffCard({ name, role, bookings, status }) {
  return (
    <div className="rounded-2xl border border-gray-200 bg-white px-5 pt-7 pb-4 shadow-sm">
      <div className="text-center">
        <h3 className="text-[17px] font-medium text-neutral-900">{name}</h3>
        <p className="mt-0.5 text-sm text-neutral-600">{role}</p>
      </div>

      <div className="mt-6 flex items-center justify-between border-t border-gray-200 pt-3">
        <span className="text-xs text-neutral-700">{bookings} bookings today</span>
        <span className="rounded-full bg-[#F5E9E4] px-2.5 py-1 text-[11px] font-medium text-neutral-800">
          {status}
        </span>
      </div>
    </div>
  );
}

export default function StaffPage() {
  return (
    <div className="min-h-screen bg-[#F5F5F5] px-5 py-6 font-sans text-neutral-900">
      {/* Header */}
      <header className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-semibold tracking-tight text-stone-900">Staff</h1>
          <p className="mt-1 text-sm text-neutral-700">
            18 active stylists, estheticians, and studio coordinators
          </p>
        </div>

        <button
          type="button"
          className="flex shrink-0 items-center gap-2 whitespace-nowrap rounded-xl bg-[#8B5A2B] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#774a22] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8B5A2B] focus-visible:ring-offset-2"
        >
          <UserPlusIcon />
          Add staff member
        </button>
      </header>

      {/* Staff grid */}
      <section className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {staff.map((member) => (
          <StaffCard key={member.name} {...member} />
        ))}
      </section>
    </div>
  );
}