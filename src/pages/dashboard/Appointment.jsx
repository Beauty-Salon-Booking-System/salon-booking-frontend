import React from 'react'

function Appointment() {
  return (
    <div className='min-h-screen space-y-6 bg-[#f7f7f7] p-6 text-stone-900'>
        <div className='flex flex-wrap items-center justify-between gap-4'>
            <div>
                <p className='text-3xl font-semibold tracking-tight text-stone-900'>Appointments</p>
                <p className='mt-1 text-sm text-stone-500'>Manage bookings, Stylist assignments, and check-in status</p>
            </div>
            <div>
                <button className='bg-[#855A33] text-white px-3 py-2 rounded-[10px]'>
                    + New appointment
                </button>
            </div>
        </div>

        <div className='flex justify-between'>
            <div className='flex justify-between w-70 bg-white px-4 py-4 rounded-[15px] border-gray-200 border-[1px] transition '>
                <div>
                    <p className=' text-stone-500 mb-4 font-medium'>Scheduled Today</p>
                    <p className='text-2xl font-mono'>24</p>
                </div>
                <div>
                    <button>icon</button>
                </div>
            </div>
            <div className='flex justify-between w-70 bg-white px-4 py-4 rounded-[15px] border-gray-200 border-[1px] transition '>
                <div>
                    <p className=' text-stone-500 mb-4 font-medium'>Confirmed</p>
                    <p className='text-2xl font-mono'>24</p>
                </div>
                <div>
                    <button>icon</button>
                </div>
            </div>
            <div className='flex justify-between w-70 bg-white px-4 py-4 rounded-[15px] border-gray-200 border-[1px] transition '>
                <div>
                    <p className=' text-stone-500 mb-4 font-medium'>Pending</p>
                    <p className='text-2xl font-mono'>24</p>
                </div>
                <div>
                    <button>icon</button>
                </div>
            </div>
            <div className='flex justify-between w-70 bg-white px-4 py-4 rounded-[15px] border-gray-200 border-[1px] transition '>
                <div>
                    <p className=' text-stone-500 mb-4 font-medium'>No-Show Rate</p>
                    <p className='text-2xl font-mono'>24</p>
                </div>
                <div>
                    <button>icon</button>
                </div>
            </div>
               
        </div>

        <div className='w-full bg-white border-gray-200 border-[2px] rounded-[10px]'>
            <div className='flex justify-between px-4 py-4'>
                <div className='flex gap-4'>
                    <p className='bg-[#855A33] w-[85px] text-center py-1 rounded-[8px] text-white'>All (24)</p>
                    <p className='bg-gray-100 px-[12px] text-center py-1 rounded-[8px] text-stone-500 '>Confirmed (19)</p>
                    <p className='bg-gray-100 px-[12px]  text-center py-1 rounded-[8px] text-stone-500'>Pending (4)</p>
                </div>
                <div>
                    <p className='text-stone-500'>Saturday, Nov 21, 2026</p>
                </div>
            </div>
            <div className="w-full overflow-x-auto rounded-xl border border-gray-200 bg-white shadow-sm">
            <table className="w-full border-collapse text-left text-sm text-gray-700">
                <thead>
                <tr className="border-b border-gray-200 bg-gray-50/80 text-xs font-semibold uppercase tracking-wider text-gray-500">
                    <th className="px-6 py-4">Time</th>
                    <th className="px-6 py-4">Client</th>
                    <th className="px-6 py-4">Service</th>
                    <th className="px-6 py-4">Stylist</th>
                    <th className="px-6 py-4">Duration</th>
                    <th className="px-6 py-4 text-right">Price</th>
                    <th className="px-6 py-4 text-center">Status</th>
                </tr>
                </thead>

                <tbody className="divide-y divide-gray-100">
                <tr className="transition-colors hover:bg-gray-50/80">
                    <td className="whitespace-nowrap px-6 py-4 font-semibold text-gray-900">
                    09:30
                    </td>
                    <td className="whitespace-nowrap px-6 py-4 font-medium text-gray-900">
                    REUN VIECHKA
                    </td>
                    <td className="whitespace-nowrap px-6 py-4 text-gray-600">
                    Hair Cut
                    </td>
                    <td className="whitespace-nowrap px-6 py-4 text-gray-600">
                    Jessica
                    </td>
                    <td className="whitespace-nowrap px-6 py-4 text-gray-500">
                    45 min
                    </td>
                    <td className="whitespace-nowrap px-6 py-4 text-right font-semibold text-gray-900">
                    $85.00
                    </td>
                    <td className="whitespace-nowrap px-6 py-4 text-center">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-700 ring-1 ring-inset ring-emerald-600/20">
                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-500"></span>
                        Confirmed
                    </span>
                    </td>
                </tr>
                <tr className="transition-colors hover:bg-gray-50/80">
                    <td className="whitespace-nowrap px-6 py-4 font-semibold text-gray-900">
                    09:30
                    </td>
                    <td className="whitespace-nowrap px-6 py-4 font-medium text-gray-900">
                    REUN VIECHKA
                    </td>
                    <td className="whitespace-nowrap px-6 py-4 text-gray-600">
                    Hair Cut
                    </td>
                    <td className="whitespace-nowrap px-6 py-4 text-gray-600">
                    Jessica
                    </td>
                    <td className="whitespace-nowrap px-6 py-4 text-gray-500">
                    45 min
                    </td>
                    <td className="whitespace-nowrap px-6 py-4 text-right font-semibold text-gray-900">
                    $85.00
                    </td>
                    <td className="whitespace-nowrap px-6 py-4 text-center">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-700 ring-1 ring-inset ring-emerald-600/20">
                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-500"></span>
                        Confirmed
                    </span>
                    </td>
                </tr>
                <tr className="transition-colors hover:bg-gray-50/80">
                    <td className="whitespace-nowrap px-6 py-4 font-semibold text-gray-900">
                    09:30
                    </td>
                    <td className="whitespace-nowrap px-6 py-4 font-medium text-gray-900">
                    REUN VIECHKA
                    </td>
                    <td className="whitespace-nowrap px-6 py-4 text-gray-600">
                    Hair Cut
                    </td>
                    <td className="whitespace-nowrap px-6 py-4 text-gray-600">
                    Jessica
                    </td>
                    <td className="whitespace-nowrap px-6 py-4 text-gray-500">
                    45 min
                    </td>
                    <td className="whitespace-nowrap px-6 py-4 text-right font-semibold text-gray-900">
                    $85.00
                    </td>
                    <td className="whitespace-nowrap px-6 py-4 text-center">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-700 ring-1 ring-inset ring-emerald-600/20">
                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-500"></span>
                        Confirmed
                    </span>
                    </td>
                </tr>
                <tr className="transition-colors hover:bg-gray-50/80">
                    <td className="whitespace-nowrap px-6 py-4 font-semibold text-gray-900">
                    09:30
                    </td>
                    <td className="whitespace-nowrap px-6 py-4 font-medium text-gray-900">
                    REUN VIECHKA
                    </td>
                    <td className="whitespace-nowrap px-6 py-4 text-gray-600">
                    Hair Cut
                    </td>
                    <td className="whitespace-nowrap px-6 py-4 text-gray-600">
                    Jessica
                    </td>
                    <td className="whitespace-nowrap px-6 py-4 text-gray-500">
                    45 min
                    </td>
                    <td className="whitespace-nowrap px-6 py-4 text-right font-semibold text-gray-900">
                    $85.00
                    </td>
                    <td className="whitespace-nowrap px-6 py-4 text-center">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-700 ring-1 ring-inset ring-emerald-600/20">
                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-500"></span>
                        Confirmed
                    </span>
                    </td>
                </tr>
                </tbody>
            </table>
            </div>
        </div>   

    </div>
  )
}

export default Appointment
