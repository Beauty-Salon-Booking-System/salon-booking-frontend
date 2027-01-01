import { useEffect, useState } from "react";
import { getStaff } from "../../services/Staffapi";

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
  const [staff, setStaff] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchStaff = async () => {
    try {
      setLoading(true);
      setError("");

      const result = await getStaff();
      const staffList = Array.isArray(result)
        ? result
        : result?.data ?? result?.staff ?? [];

      setStaff(staffList);
    } catch (err) {
      console.error("Fetch Staff Error:", err);
      setError(err.message || "Failed to fetch staff.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStaff();
  }, []);

  return (
    <div className="min-h-screen bg-[#F5F5F5] px-5 py-6 font-sans text-neutral-900">
      {/* Header */}
      <header className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-semibold tracking-tight text-stone-900">Staff</h1>
          <p className="mt-1 text-sm text-neutral-700">
            {loading
              ? "Loading staff..."
              : `${staff.length} active stylists, estheticians, and studio coordinators`}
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

      {loading && (
        <div className="mt-5 rounded-2xl border border-gray-200 bg-white p-6 text-center text-sm text-neutral-600">
          Loading staff...
        </div>
      )}

      {error && (
        <div className="mt-5 flex flex-col gap-3 rounded-2xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-700 sm:flex-row sm:items-center sm:justify-between">
          <span>{error}</span>
          <button
            type="button"
            onClick={fetchStaff}
            className="w-fit rounded-lg border border-rose-300 bg-white px-3.5 py-2 text-xs sm:text-sm font-medium text-rose-700 transition hover:bg-rose-100"
          >
            Retry
          </button>
        </div>
      )}

      {/* Staff grid */}
      {!loading && !error && (
        <section className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {staff.length > 0 ? (
            staff.map((member, index) => (
              <StaffCard
                key={member.id ?? member._id ?? member.name ?? index}
                name={
                  member.name ??
                  member.full_name ??
                  member.fullName ??
                  "Unnamed Staff"
                }
                role={
                  member.role ??
                  member.position ??
                  member.specialty ??
                  "Salon Staff"
                }
                bookings={
                  member.bookings ??
                  member.bookings_today ??
                  member.today_bookings ??
                  0
                }
                status={member.status ?? "On Shift"}
              />
            ))
          ) : (
            <div className="col-span-full rounded-2xl border border-gray-200 bg-white p-6 text-center text-sm text-neutral-600">
              No staff members found.
            </div>
          )}
        </section>
      )}
    </div>
  );
}