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
        <div className='bg-white w-90 px-4 py-4'>
            <div className='flex justify-between'>
                <p>Save 15%</p>
                <p>42 sold</p>
            </div>
            <div>
                <p>Bridal Glow Suit</p>
                <p>Hair trial, wedding-day styling, facial treatment, and gel manicure.</p>
                <hr />
            </div>
            <div className='flex justify-between'>
                <p>4 sessions</p>
                <p>$380.00</p>
            </div>
            
        </div>
    </div>
  )
}

export default Package
