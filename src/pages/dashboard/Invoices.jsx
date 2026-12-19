import React from "react";

function Invoices() {
  // Store or fetch your invoice data here later
  const invoices = [
    // {
    //   id: "INV-2026-841",
    //   client: "",
    //   issuedDate: "",
    //   amount: "",
    //   status: "Paid", // "Paid" | "Unpaid"
    // },
  ];

  const getStatusStyle = (status) => {
    if (status === "Paid") return "bg-[#f5eae6] text-[#734b28]";
    return "bg-stone-200/80 text-stone-700";
  };

  return (
    <div className="min-h-screen space-y-6 bg-[#f7f7f7] p-6 text-stone-900">
      {/* 1. PAGE HEADER */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-semibold tracking-tight text-stone-900">
            Invoices
          </h1>
          <p className="mt-1 text-sm text-stone-500">
            Issued client invoices and payment status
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
            <line x1="12" y1="5" x2="12" y2="19" />
            <line x1="5" y1="12" x2="19" y2="12" />
          </svg>
          Create invoice
        </button>
      </div>

      {/* 2. INVOICES TABLE CARD */}
      <div className="overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-2xs">
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left">
            <thead>
              <tr className="border-b border-stone-200 bg-stone-50 text-xs font-medium text-stone-500">
                <th className="px-6 py-3.5 font-medium">Invoice ID</th>
                <th className="px-6 py-3.5 font-medium">Client</th>
                <th className="px-6 py-3.5 font-medium">Issued Date</th>
                <th className="px-6 py-3.5 font-medium">Amount</th>
                <th className="px-6 py-3.5 font-medium">Status</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-stone-200/70 text-sm">
              {invoices.length === 0 ? (
                <tr>
                  <td colSpan={5} className="p-6">
                    <div className="flex min-h-56 items-center justify-center rounded-xl border border-dashed border-stone-200 bg-stone-50/50 p-6 text-center">
                      <p className="text-sm text-stone-400">
                        Invoice rows will render here once connected to invoice
                        data.
                      </p>
                    </div>
                  </td>
                </tr>
              ) : (
                invoices.map((invoice) => (
                  <tr
                    key={invoice.id}
                    className="transition-colors hover:bg-stone-50/80"
                  >
                    <td className="px-6 py-4 font-mono text-xs text-stone-700">
                      {invoice.id}
                    </td>
                    <td className="px-6 py-4 font-semibold text-stone-900">
                      {invoice.client}
                    </td>
                    <td className="px-6 py-4 text-stone-500">
                      {invoice.issuedDate}
                    </td>
                    <td className="px-6 py-4 font-semibold text-stone-900">
                      {invoice.amount}
                    </td>
                    <td className="px-6 py-4">
                      <span
                        className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-medium ${getStatusStyle(
                          invoice.status,
                        )}`}
                      >
                        {invoice.status}
                      </span>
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

export default Invoices;
