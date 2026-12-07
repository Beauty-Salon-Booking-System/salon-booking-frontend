import React from 'react'

function Package() {
  return (
    <div className='min-h-screen space-y-6 bg-[#f7f7f7] p-6 text-stone-900'>
      <div className='flex flex-wrap items-center justify-between gap-4'>
            <div>
                <p className='text-3xl font-semibold tracking-tight text-stone-900'>Packages</p>
                <p className='mt-1 text-sm text-stone-500'>Bundled treatment series and seasonal studio offers</p>
            </div>
            <div>
                <button className='bg-[#855A33] text-white px-3 py-2 rounded-[10px]'>
                    + Create Package
                </button>
            </div>
        </div>

        {/* Box Data */}
        <div className='flex justify-between'>
            <div className='bg-white w-90 px-5 py-4 rounded-[10px] border-2 border-gray-200'>
                <div className='flex justify-between'>
                    <p className='bg-[#F4EAE8] px-2 rounded-b-2xl rounded-t-2xl'>Save 15%</p>
                    <p className='font-stretch-50%'>42  sold</p>
                </div>
                <div>
                    <p className='font-medium text-2xl px-2 py-2'>Bridal Glow Suit</p>
                    <p className=''>Hair trial, wedding-day styling, facial treatment, and gel manicure.</p><br />
                    <hr className='pt-2 pb-2 text-gray-300' />
                </div>
                <div className='flex justify-between '>
                    <p className='text-gray-500'>4 sessions</p>
                    <p className='font-medium'>$380.00</p>
                </div>
            </div>
            <div className='bg-white w-90 px-5 py-4 rounded-[10px] border-2 border-gray-200'>
                <div className='flex justify-between'>
                    <p className='bg-[#F4EAE8] px-2 rounded-b-2xl rounded-t-2xl'>Save 15%</p>
                    <p className='font-stretch-50%'>42  sold</p>
                </div>
                <div>
                    <p className='font-medium text-2xl px-2 py-2'>Bridal Glow Suit</p>
                    <p className=''>Hair trial, wedding-day styling, facial treatment, and gel manicure.</p><br />
                    <hr className='pt-2 pb-2 text-gray-300' />
                </div>
                <div className='flex justify-between '>
                    <p className='text-gray-500'>4 sessions</p>
                    <p className='font-medium'>$380.00</p>
                </div>
            </div>
            <div className='bg-white w-90 px-5 py-4 rounded-[10px] border-2 border-gray-200'>
                <div className='flex justify-between'>
                    <p className='bg-[#F4EAE8] px-2 rounded-b-2xl rounded-t-2xl'>Save 15%</p>
                    <p className='font-stretch-50%'>42  sold</p>
                </div>
                <div>
                    <p className='font-medium text-2xl px-2 py-2'>Bridal Glow Suit</p>
                    <p className=''>Hair trial, wedding-day styling, facial treatment, and gel manicure.</p><br />
                    <hr className='pt-2 pb-2 text-gray-300' />
                </div>
                <div className='flex justify-between '>
                    <p className='text-gray-500'>4 sessions</p>
                    <p className='font-medium'>$380.00</p>
                </div>
            </div>
            
        </div>
    </div>
  )
}

export default Package
