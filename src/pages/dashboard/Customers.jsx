import React from "react";

function Customers() {
  // Store or fetch your customer data here later
  const customers = [
    // {
    //   id: 1,
    //   name: "",
    //   email: "",
    //   visits: 0,
    //   totalSpent: "",
    //   membership: "",
    //   lastVisit: "",
    // },
  ];

  const getMembershipStyle = (tier) => {
    if (tier === "VIP Gold") return "bg-[#f5eae6] text-[#734b28]";
    if (tier === "Silver") return "bg-stone-200/80 text-stone-700";
    return "bg-stone-100 text-stone-600";
  };

  return (
    <div className="min-h-screen space-y-6 bg-[#f7f7f7] p-6 text-stone-900">
      {/* 1. PAGE HEADER */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-semibold tracking-tight text-stone-900">
            Customers
          </h1>
          <p className="mt-1 text-sm text-stone-500">
            {customers.length} active client profiles and visit history
          </p>
        </div>

        <button
          type="button"
          className="flex cursor-pointer items-center gap-2 rounded-xl bg-[#734b28] px-4 py-2.5 text-sm font-medium text-white transition hover:bg-[#5d3c20]"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
            <circle cx="9" cy="7" r="4" />
            <line x1="19" y1="8" x2="19" y2="14" />
            <line x1="22" y1="11" x2="16" y2="11" />
          </svg>
          Add customer
        </button>
      </div>

      {/* 2. CUSTOMERS TABLE CARD */}
      <div className="overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-2xs">
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left">
            <thead>
              <tr className="border-b border-stone-200 bg-stone-50 text-xs font-medium text-stone-500">
                <th className="px-6 py-3.5 font-medium">Customer</th>
                <th className="px-6 py-3.5 font-medium">Email</th>
                <th className="px-6 py-3.5 font-medium">Visits</th>
                <th className="px-6 py-3.5 font-medium">Total Spent</th>
                <th className="px-6 py-3.5 font-medium">Membership</th>
                <th className="px-6 py-3.5 font-medium">Last Visit</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-stone-200/70 text-sm">
              {customers.length === 0 ? (
                <tr>
                  <td colSpan={6} className="p-6">
                    <div className="flex min-h-56 items-center justify-center rounded-xl border border-dashed border-stone-200 bg-stone-50/50 p-6 text-center">
                      <p className="text-sm text-stone-400">
                        Customer rows will render here once connected to
                        customer data.
                      </p>
                    </div>
                  </td>
                </tr>
              ) : (
                customers.map((customer) => (
                  <tr
                    key={customer.id}
                    className="transition-colors hover:bg-stone-50/80"
                  >
                    <td className="px-6 py-4 font-semibold text-stone-900">
                      {customer.name}
                    </td>
                    <td className="px-6 py-4 text-stone-500">
                      {customer.email}
                    </td>
                    <td className="px-6 py-4 text-stone-700">
                      {customer.visits}
                    </td>
                    <td className="px-6 py-4 font-semibold text-stone-900">
                      {customer.totalSpent}
                    </td>
                    <td className="px-6 py-4">
                      <span
                        className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-medium ${getMembershipStyle(
                          customer.membership
                        )}`}
                      >
                        {customer.membership}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-stone-500">
                      {customer.lastVisit}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default Customers;