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
    if (tier === "VIP Gold") return "bg-[#EFE6DF] text-[#7A5230]";
    if (tier === "Silver") return "bg-[#EFECE9] text-[#5C554F]";
    return "bg-stone-100 text-stone-600";
  };

  return (
    <div className="min-h-screen bg-[#F8F7F4] p-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold text-stone-900">Customers</h1>
            <p className="text-sm text-stone-500 mt-1">
              {customers.length} active client profiles and visit history
            </p>
          </div>

          <button
            type="button"
            className="flex items-center gap-2 bg-[#8B6239] hover:bg-[#734F2D] text-white text-sm font-medium px-4 py-2.5 rounded-lg transition-colors cursor-pointer"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="w-4 h-4"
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

        {/* Table Card */}
        <div className="bg-white border border-stone-200 rounded-xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-[#F3F2EE] border-b border-stone-200 text-xs font-medium text-stone-500">
                  <th className="py-3.5 pl-16 pr-4 font-medium">Customer</th>
                  <th className="py-3.5 px-4 font-medium">Email</th>
                  <th className="py-3.5 px-4 font-medium">Visits</th>
                  <th className="py-3.5 px-4 font-medium">Total Spent</th>
                  <th className="py-3.5 px-4 font-medium">Membership</th>
                  <th className="py-3.5 px-4 font-medium">Last Visit</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-stone-200/70 text-sm">
                {customers.length === 0 ? (
                  <tr>
                    <td
                      colSpan={6}
                      className="py-12 text-center text-stone-400"
                    >
                      No customer data yet. Populate the{" "}
                      <code className="text-stone-600">customers</code> array to
                      display rows here.
                    </td>
                  </tr>
                ) : (
                  customers.map((customer) => (
                    <tr
                      key={customer.id}
                      className="hover:bg-stone-50/80 transition-colors"
                    >
                      <td className="py-4 pl-16 pr-4 font-semibold text-stone-900">
                        {customer.name}
                      </td>
                      <td className="py-4 px-4 text-stone-500">
                        {customer.email}
                      </td>
                      <td className="py-4 px-4 text-stone-700">
                        {customer.visits}
                      </td>
                      <td className="py-4 px-4 font-semibold text-stone-900">
                        {customer.totalSpent}
                      </td>
                      <td className="py-4 px-4">
                        <span
                          className={`inline-block px-2.5 py-0.5 rounded-full text-xs font-medium ${getMembershipStyle(
                            customer.membership
                          )}`}
                        >
                          {customer.membership}
                        </span>
                      </td>
                      <td className="py-4 px-4 text-stone-500">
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
    </div>
  );
}

export default Customers;