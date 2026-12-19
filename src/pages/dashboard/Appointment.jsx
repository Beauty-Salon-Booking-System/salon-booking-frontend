import React from 'react';

function Appointment() {
  const appointments = [
    {
      id: 1,
      time: '09:30',
      client: 'REUN VIECHKA',
      service: 'Hair Cut',
      stylist: 'Jessica',
      duration: '45 min',
      price: '$85.00',
      status: 'Confirmed',
    },
    {
      id: 2,
      time: '10:30',
      client: 'SOK DARA',
      service: 'Hair Coloring',
      stylist: 'Sophia',
      duration: '60 min',
      price: '$120.00',
      status: 'Pending',
    },
    {
      id: 3,
      time: '11:30',
      client: 'CHAN SREY',
      service: 'Hair Wash',
      stylist: 'Jessica',
      duration: '30 min',
      price: '$35.00',
      status: 'Confirmed',
    },
    {
      id: 4,
      time: '13:00',
      client: 'KIM VANN',
      service: 'Hair Styling',
      stylist: 'Emma',
      duration: '45 min',
      price: '$65.00',
      status: 'Pending',
    },
  ];

  const summary = [
    {
      title: 'Scheduled Today',
      value: '24',
      icon: '📅',
    },
    {
      title: 'Confirmed',
      value: '19',
      icon: '✓',
    },
    {
      title: 'Pending',
      value: '4',
      icon: '◷',
    },
    {
      title: 'No-Show Rate',
      value: '4.2%',
      icon: '↗',
    },
  ];
  return (
    <div className="min-h-screen space-y-6 bg-[#f7f7f7] p-3 sm:p-5 lg:p-6 text-stone-900">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight">
            Appointments
          </h1>
          <p className="mt-1 text-xs sm:text-sm text-stone-500">
            Manage bookings, Stylist assignments, and check-in status
          </p>
        </div>
        <button className="w-full sm:w-auto bg-[#855A33] hover:bg-[#704927] transition text-white px-4 py-2.5 rounded-[10px] text-sm font-medium">
          + New appointment
        </button>
      </div>
      {/* Summary Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        {summary.map((item, index) => (
          <div
            key={index}
            className="flex items-center justify-between gap-2 bg-white p-3 sm:p-5 rounded-[15px] border border-gray-200 hover:shadow-sm transition"
          >
            <div className="min-w-0">
              <p className="text-xs sm:text-sm text-stone-500 font-medium mb-3">
                {item.title}
              </p>
              <p className="text-xl sm:text-2xl font-semibold">
                {item.value}
              </p>
            </div>
            <div className="flex-shrink-0 flex items-center justify-center w-9 h-9 sm:w-11 sm:h-11 rounded-xl bg-[#F5EDE5] text-[#855A33] text-lg sm:text-xl">
              {item.icon}
            </div>
          </div>
        ))}
      </div>
      {/* Appointment Table Section */}
      <div className="w-full bg-white border border-gray-200 rounded-[12px] overflow-hidden">
        {/* Filter Header */}
        <div className="flex flex-col gap-4 p-4 sm:p-5 lg:flex-row lg:items-center lg:justify-between">
          {/* Status Filters */}
          <div className="flex gap-2 overflow-x-auto pb-1">
            <button className="flex-shrink-0 bg-[#855A33] px-4 py-2 rounded-lg text-white text-xs sm:text-sm">
              All (24)
            </button>
            <button className="flex-shrink-0 bg-gray-100 hover:bg-gray-200 px-4 py-2 rounded-lg text-stone-500 text-xs sm:text-sm">
              Confirmed (19)
            </button>
            <button className="flex-shrink-0 bg-gray-100 hover:bg-gray-200 px-4 py-2 rounded-lg text-stone-500 text-xs sm:text-sm">
              Pending (4)
            </button>
          </div>
          <p className="text-xs sm:text-sm text-stone-500 whitespace-nowrap">
            Saturday, Nov 21, 2026
          </p>
        </div>
        {/* Responsive Table */}
        <div className="w-full overflow-x-auto">
          <table className="w-full min-w-[850px] border-collapse text-left text-sm text-gray-700">
            <thead>
              <tr className="border-y border-gray-200 bg-gray-50 text-xs font-semibold uppercase tracking-wider text-gray-500">
                <th className="px-5 py-4">Time</th>
                <th className="px-5 py-4">Client</th>
                <th className="px-5 py-4">Service</th>
                <th className="px-5 py-4">Stylist</th>
                <th className="px-5 py-4">Duration</th>
                <th className="px-5 py-4 text-right">Price</th>
                <th className="px-5 py-4 text-center">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {appointments.map((item) => (
                <tr
                  key={item.id}
                  className="hover:bg-gray-50 transition-colors"
                >
                  <td className="whitespace-nowrap px-5 py-4 font-semibold text-gray-900">
                    {item.time}
                  </td>
                  <td className="whitespace-nowrap px-5 py-4 font-medium text-gray-900">
                    {item.client}
                  </td>
                  <td className="whitespace-nowrap px-5 py-4 text-gray-600">
                    {item.service}
                  </td>
                  <td className="whitespace-nowrap px-5 py-4 text-gray-600">
                    {item.stylist}
                  </td>
                  <td className="whitespace-nowrap px-5 py-4 text-gray-500">
                    {item.duration}
                  </td>
                  <td className="whitespace-nowrap px-5 py-4 text-right font-semibold text-gray-900">
                    {item.price}
                  </td>
                  <td className="whitespace-nowrap px-5 py-4 text-center">
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium ${
                        item.status === 'Confirmed'
                          ? 'bg-emerald-50 text-emerald-700'
                          : 'bg-amber-50 text-amber-700'
                      }`}
                    >
                      <span
                        className={`h-1.5 w-1.5 rounded-full ${
                          item.status === 'Confirmed'
                            ? 'bg-emerald-500'
                            : 'bg-amber-500'
                        }`}
                      />
                      {item.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {/* Footer */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 border-t border-gray-200 p-4">
          <p className="text-xs sm:text-sm text-stone-500">
            Showing 4 of 24 appointments
          </p>
          <div className="flex items-center gap-2">
            <button className="px-3 py-2 text-xs sm:text-sm border border-gray-200 rounded-lg hover:bg-gray-50">
              Previous
            </button>
            <button className="px-3 py-2 text-xs sm:text-sm bg-[#855A33] text-white rounded-lg">
              1
            </button>
            <button className="px-3 py-2 text-xs sm:text-sm border border-gray-200 rounded-lg hover:bg-gray-50">
              2
            </button>
            <button className="px-3 py-2 text-xs sm:text-sm border border-gray-200 rounded-lg hover:bg-gray-50">
              Next
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Appointment;
