import React from 'react'

export const Profile = () => {
  return (
    <div className='h-[40rem] flex pl-10 py-10 bg-[#080814]'>

        {/* Left Panel */}
        <div className='text-white h-[35rem] w-[20rem] px-5 py-4 rounded-2xl bg-[#16142b] flex flex-col justify-between'>
            
            {/* Image Section */}
            <div className='flex justify-center'>
              <div className='bg-pink-800 h-[16rem] w-[11rem] rounded-xl flex items-center justify-center'>
                Real Image
              </div>
            </div>

            {/* Stats Section */}
            <div className='h-[13rem] px-2 flex flex-col gap-2'>
                
                <div className='flex justify-between items-center'> 
                  <h2 className='text-xl font-extrabold'>Sung Jin-Woo</h2>
                  <span className='text-sm font-bold bg-purple-600 px-3 py-1 rounded-xl'>S</span>
                </div>

                <div className='flex justify-between text-sm font-semibold text-gray-300'>
                  <span>S-Rank Class</span>
                  <span>Level 101</span>
                </div>

                <div className='mt-3 text-sm text-gray-400'>
                  Other Stats...
                </div>

            </div>

        </div>

        {/* Right Panel */}
        <div className='flex-1 ml-10 bg-[#0d0c1a] rounded-2xl p-6 text-white'>
            Right Content
        </div>

    </div>
  )
}