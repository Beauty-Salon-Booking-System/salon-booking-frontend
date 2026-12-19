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
      name: "Digital Wallets",
      prince: '2,180.00',
    },
    {
      id: 1,
      name: "Cash Drawer",
      prince: '990.00',
    }
  ]
  const Data =[
    {
      id:1,
      transaction: 'TXN-99214',
      client: 'Claire Watson',
      method: 'Visa...4242',
      amount: '132.84',
      status: 'Settled',
    },
    {
      id:2,
      transaction: "TXN-99213",
      client: 'Sopie Brown',
      method: 'ApplePay',
      amount: '160.00',
      status: 'Settled',
    },
    {
      id:3,
      transaction: 'TXN-99212',
      client: 'Elena Miller',
      method: 'Mastercard****8819',
      amount: '295.00',
      status: 'Settled',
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
          {payment.map((item) => (
          <div key={item.id} className='bg-white px-5 w-90 sm:px-6 py-4 rounded-2xl border-1 border-gray-300'>
              <p>{item.name}</p>
              <p className='text-3xl'>{item.prince}</p>
          </div>
          ))}
      </div>

      {/* Responsive Table */}
      <div className='w-full overflow-x-auto rounded-xl border border-gray-300'>

          <table className='w-full min-w-[850px] text-left text-sm text-gray-700 rounded-l-2xl'>
            <thead>
                <tr className=' bg-gray-200 text-sm font-semibold tracking-wider text-gray-500 rounded-3xl'>
                    <td className='px-5 py-4'>Transaction</td>
                    <td className='px-5 py-4'>Client</td>
                    <td className='px-5 py-4'>Method</td>
                    <td className='px-5 py-4'>Amount</td>
                    <td className='px-5 py-4'>Status</td>
                </tr>
            </thead>
            <tbody className='divide-y divide-gray-100'>
              {Data.map((item) => (
                <tr key={item.id} className='bg-white transition-colors'>
                    <td className='whitespace-nowrap px-5 py-4 text-gray-600'>{item.transaction}</td>
                    <td className='whitespace-nowrap px-5 py-4 font-medium text-gray-900'>{item.client}</td>
                    <td className='whitespace-nowrap px-5 py-4 text-gray-600'>{item.method}</td>
                    <td className='whitespace-nowrap px-5 py-4 text-right font-semibold text-gray-900'>${item.amount}</td>
                    <td className='whitespace-nowrap px-5 py-4 text-gray-700 font-medium'><span className='px-3 py-1 rounded-2xl bg-[#F5EDE5]'>{item.status}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
      </div>
    </div>
  )
}

export default Payment;

