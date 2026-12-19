
import React from 'react';

function Package() {

  // Array of Objects
  const packages = [
    {
      id: 1,
      discount: 'Save 15%',
      sold: 42,
      name: 'Bridal Glow Suit',
      description: 'Hair trial, wedding-day styling, facial treatment, and gel manicure.',
      sessions: '4 sessions',
      price: '$380.00',
    },
    {
      id: 2,
      discount: 'Save 20%',
      sold: 35,
      name: 'Luxury Hair Care',
      description: 'Hair wash, deep conditioning, hair treatment, and professional styling.',
      sessions: '5 sessions',
      price: '$250.00',
    },
    {
      id: 3,
      discount: 'Save 10%',
      sold: 28,
      name: 'Beauty Relax Package',
      description: 'Facial treatment, body massage, manicure, and premium skin care.',
      sessions: '4 sessions',
      price: '$320.00',
    },
  ];
  return (
    <div className='min-h-screen space-y-6 bg-[#f7f7f7] p-3 sm:p-5 lg:p-6 text-stone-900'>
      {/* Header */}
      <div className='flex flex-col sm:flex-row sm:items-center justify-between gap-4'>
        <div>
          <p className='text-2xl sm:text-3xl font-semibold tracking-tight text-stone-900'>
            Packages
          </p>
          <p className='mt-1 text-xs sm:text-sm text-stone-500'>
            Bundled treatment series and seasonal studio offers
          </p>
        </div>
        <div>
          <button className='bg-[#855A33] hover:bg-[#704927] transition text-white px-4 py-2.5 rounded-[10px] w-full sm:w-auto'>
            + Create Package
          </button>
        </div>
      </div>
      {/* Box Data */}
      <div className='grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4 lg:gap-5'>
        {packages.map((item) => (
          <div
            key={item.id}
            className='bg-white w-full px-5 sm:px-6 py-5 border-[2px] border-gray-200 rounded-[10px] hover:shadow-md transition duration-300'
          >
            {/* Discount and Sold */}
            <div className='flex justify-between items-center gap-2'>
              <p className='bg-[#F4EAE8] px-3 py-1 rounded-2xl text-sm text-[#855A33] font-medium'>
                {item.discount}
              </p>
              <p className='text-sm text-stone-500'>
                {item.sold} sold
              </p>
            </div>
            {/* Package Information */}
            <div>
              <p className='font-medium mt-4 mb-3 text-lg'>
                {item.name}
              </p>
              <p className='mb-4 text-sm text-stone-500 leading-relaxed min-h-[60px]'>
                {item.description}
              </p>
              <hr className='border-gray-200' />
            </div>
            {/* Package Price */}
            <div className='flex justify-between items-center gap-2 mt-4'>
              <p className='text-sm text-stone-500'>
                {item.sessions}
              </p>
              <p className='font-semibold text-[#855A33] text-lg'>
                {item.price}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Package;
