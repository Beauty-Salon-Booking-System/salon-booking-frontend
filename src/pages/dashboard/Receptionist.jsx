import { Link } from "react-router-dom";

function Receptionist() {
  const formattedDate = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    month: "short",
    day: "numeric",
    year: "numeric",
  });

  return (
    <div className="min-h-screen space-y-6 bg-[#f7f7f7] p-6 text-stone-900">
      {/* 1. PAGE HEADER */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-semibold tracking-tight text-stone-900">
            Receptionist Desk
          </h1>
          <p className="mt-1 text-sm text-stone-500">
            Front-desk client check-in, walk-in queue, and chair readiness
          </p>
        </div>

        <span className="rounded-xl border border-stone-200 bg-white px-4 py-2 text-sm font-medium text-stone-800 shadow-2xs">
          {formattedDate}
        </span>
      </div>

      {/* 2. KPI SUMMARY ROW (Design skeleton — connect counts later) */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {/* Card 1: Checked In */}
        <div className="flex items-center justify-between rounded-2xl border border-stone-200 bg-white px-6 py-5 shadow-2xs">
          <div>
            <p className="text-sm font-medium text-stone-500">Checked In</p>
            <p className="mt-2 text-3xl font-semibold text-stone-900">—</p>
          </div>
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-stone-100 text-[#734b28]">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
              <circle cx="9" cy="7" r="4" />
              <polyline points="16 11 18 13 22 9" />
            </svg>
          </div>
        </div>

        {/* Card 2: Waiting in Lounge */}
        <div className="flex items-center justify-between rounded-2xl border border-stone-200 bg-white px-6 py-5 shadow-2xs">
          <div>
            <p className="text-sm font-medium text-stone-500">
              Waiting in Lounge
            </p>
            <p className="mt-2 text-3xl font-semibold text-stone-900">—</p>
          </div>
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-stone-100 text-[#734b28]">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M19 9V6a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v3" />
              <path d="M3 16a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-5a2 2 0 0 0-4 0v2H7v-2a2 2 0 0 0-4 0Z" />
              <path d="M5 18v2" />
              <path d="M19 18v2" />
            </svg>
          </div>
        </div>

        {/* Card 3: Available Chairs */}
        <div className="flex items-center justify-between rounded-2xl border border-stone-200 bg-white px-6 py-5 shadow-2xs">
          <div>
            <p className="text-sm font-medium text-stone-500">
              Available Chairs
            </p>
            <p className="mt-2 text-3xl font-semibold text-stone-900">—</p>
          </div>
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-stone-100 text-[#734b28]">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M8 2v4" />
              <path d="M16 2v4" />
              <rect width="18" height="18" x="3" y="4" rx="2" />
              <path d="M3 10h18" />
              <path d="m9 16 2 2 4-4" />
            </svg>
          </div>
        </div>
      </div>

      {/* 3. LOWER WORKSPACE */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* LEFT BOX: ARRIVAL & CHECK-IN QUEUE (Connected to route) */}
        <div className="self-start rounded-2xl border border-stone-200 bg-white p-6 shadow-2xs lg:col-span-7">
          <div className="mb-5 flex items-center justify-between">
            <Link
              to="/appointments"
              className="text-lg font-semibold text-stone-900 transition hover:text-[#734b28]"
            >
              Arrival &amp; Check-In Queue
            </Link>

            <div className="flex items-center gap-3">
              <span className="text-sm text-stone-500">0 arrivals</span>
              <Link
                to="/appointments"
                className="text-xs font-medium text-[#734b28] hover:underline"
              >
                View all
              </Link>
            </div>
          </div>

          {/* Data Slot */}
          <div className="flex min-h-56 items-center justify-center rounded-xl border border-dashed border-stone-200 bg-stone-50/50 p-6 text-center">
            <p className="text-sm text-stone-400">
              Queue rows will render here once connected to appointment data.
            </p>
          </div>
        </div>

        {/* RIGHT COLUMN: REGISTER WALK-IN + CHAIR AVAILABILITY */}
        <div className="space-y-6 lg:col-span-5">
          {/* REGISTER WALK-IN FORM (Design only — service options will come from data) */}
          <form className="rounded-2xl border border-stone-200 bg-white p-6 shadow-2xs">
            <h2 className="mb-4 text-lg font-semibold text-stone-900">
              Register Walk-In
            </h2>

            <div className="space-y-4">
              <div>
                <label className="mb-1.5 block text-xs font-medium text-stone-700">
                  Client name
                </label>
                <input
                  type="text"
                  placeholder="Full name"
                  className="w-full rounded-xl border border-stone-200 px-3.5 py-2.5 text-sm text-stone-900 placeholder:text-stone-400 focus:border-[#734b28] focus:outline-none"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-medium text-stone-700">
                  Phone number
                </label>
                <input
                  type="tel"
                  placeholder="(555) 234-5678"
                  className="w-full rounded-xl border border-stone-200 px-3.5 py-2.5 text-sm text-stone-900 placeholder:text-stone-400 focus:border-[#734b28] focus:outline-none"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-medium text-stone-700">
                  Service
                </label>
                <select
                  defaultValue=""
                  className="w-full rounded-xl border border-stone-200 bg-white px-3.5 py-2.5 text-sm text-stone-900 focus:border-[#734b28] focus:outline-none"
                >
                  <option value="" disabled>
                    Select a service...
                  </option>
                </select>
              </div>

              <button
                type="submit"
                className="mt-1 w-full cursor-pointer rounded-xl bg-[#734b28] py-2.5 text-sm font-medium text-white transition hover:bg-[#5d3c20]"
              >
                Add to queue
              </button>
            </div>
          </form>

          {/* CHAIR AVAILABILITY (Data Slot — stylists/chairs will come from data) */}
          <div className="rounded-2xl border border-stone-200 bg-white p-6 shadow-2xs">
            <h2 className="mb-4 text-lg font-semibold text-stone-900">
              Chair Availability
            </h2>

            <div className="flex min-h-32 items-center justify-center rounded-xl border border-dashed border-stone-200 bg-stone-50/50 p-4 text-center">
              <p className="text-sm text-stone-400">
                Stylist chair statuses will render here once connected to staff
                data.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Receptionist;