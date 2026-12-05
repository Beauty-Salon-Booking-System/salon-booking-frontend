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
            <div className='flex justify-between w-70 bg-white px-3 py-3 rounded-[10px] border-gray-200 border-[2px] transition duration-300 hover:scale-105 hover:border-amber-400'>
                <div>
                    <p className=' text-stone-500'>Scheduled Today</p>
                    <p className='text-2xl font-mono'>24</p>
                </div>
                <div>
                    <button>icon</button>
                </div>
            </div>
            <div className='flex justify-between w-70 bg-white px-3 py-3 rounded-[10px] border-gray-200 border-[2px]'>
                <div>
                    <p className=' text-stone-500'>Confirmed</p>
                    <p className='text-2xl font-mono'>24</p>
                </div>
                <div>
                    <button>icon</button>
                </div>
            </div>
            <div className='flex justify-between w-70 bg-white px-3 py-3 rounded-[10px] border-gray-200 border-[2px]'>
                <div>
                    <p className=' text-stone-500'>Pending</p>
                    <p className='text-2xl font-mono'>24</p>
                </div>
                <div>
                    <button>icon</button>
                </div>
            </div>
            <div className='flex justify-between w-70 bg-white px-3 py-3 rounded-[10px] border-gray-200 border-[2px]'>
                <div>
                    <p className=' text-stone-500'>No-Show Rate</p>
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
            <table className='w-full '>
                <thead>
                    <tr className='flex justify-around bg-[#f7f7f7]'>
                        <td>Time </td>
                        <td>Client</td>
                        <td>Service</td>
                        <td>Stylist</td>
                        <td>Duration</td>
                        <td>Price</td>
                        <td>Status</td>
                    </tr>
                </thead>

                <tbody>
                    <tr>
                        <td>09:30</td>
                    </tr>
                </tbody>
            </table>
        </div>   

    </div>
  )
}

export default Appointment
