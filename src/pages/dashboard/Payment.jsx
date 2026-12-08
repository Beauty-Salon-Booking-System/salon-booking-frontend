import React from 'react'

function Payment() {

  const payment = [
    {
      id: 1,
      name: "Card Settlements",
      prince: '9,420.00',
    },
    {
      id: 1,
      name: "Card Settlements",
      prince: '9,420.00',
    },
    {
      id: 1,
      name: "Card Settlements",
      prince: '9,420.00',
    }
  ]

  return (
    <div className='min-h-screen space-y-6 bg-[#f7f7f7] p-3 sm:p-5 lg:p-6 text-stone-900'>
      {/* Header */}
      <div className=' flex-col sm:flex-row sm:items-center gap-4'>
        <p className='text-2xl sm:text-3xl font-semibold tracking-tight text-stone-900'>Payment</p>
        <p className='mt-1 text-xs sm:text-sm text-stone-500'>Card, cash, and digital wallet transactions</p>
      </div>

      {/* Box Data */}
      <div className='grid grid-cols-1 sm:grid-cols-3 xm:grid-cols-3 gap-4 lg:gap-5'>
          {/* {payment.map((item) => )} */}
        <div className=' bg-white w-90 sm:px-6 py-4 rounded-2xl border-1 border-gray-300'>
          <p>Card Settlements</p>
          <p className='text-3xl'>$9,420.00</p>
        </div>
        <div className='bg-white w-90 px-5 py-4 rounded-2xl border-1 border-gray-300'>
          <p>Card Settlements</p>
          <p className='text-3xl'>$9,420.00</p>
        </div>
        <div className='bg-white w-90 px-5 py-4 rounded-2xl border-1 border-gray-300'>
          <p>Card Settlements</p>
          <p className='text-3xl'>$9,420.00</p>
        </div>
      </div>
    </div>
  )
}

export default Payment
