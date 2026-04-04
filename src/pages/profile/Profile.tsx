import React from 'react'

export const Profile = () => {
  return (
    <div className='h-[40rem] flex pl-10 py-10 bg-[#080814] text-white'>

      {/* Left Panel */}
      <div className='h-[35rem] w-[20rem] px-5 py-4 rounded-2xl bg-[#16142b] flex flex-col justify-between'>
        
        {/* Image */}
        <div className='flex justify-center'>
          <div className='bg-pink-800 h-[16rem] w-[11rem] rounded-xl flex items-center justify-center'>
            Image
          </div>
        </div>

        {/* Stats */}
        <div className='flex flex-col gap-2 text-sm'>
          <div className='flex justify-between items-center'> 
            <h2 className='text-lg font-bold'>Sung Jin-Woo</h2>
            <span className='bg-purple-600 px-3 py-1 rounded-xl text-xs'>S</span>
          </div>

          <div className='flex justify-between text-gray-300'>
            <span>S-Rank</span>
            <span>Lv.101</span>
          </div>

          <div className='text-gray-400'>Stats...</div>
        </div>

      </div>

      {/* Right Panel */}
      <div className='flex-1 ml-10 bg-[#0d0c1a] rounded-2xl p-6 space-y-6'>

        {/* Hunter Info */}
        <div>
          <h2 className='text-xl font-bold mb-2'>Hunter Info</h2>

          <div className='bg-[#1f1c3c] p-4 rounded-xl flex gap-6'>
            
            {/* Form */}
            <div className='flex flex-col gap-2 w-1/2'>
              <label className='text-sm text-gray-300'>Name</label>
              <input className='bg-[#2a2755] p-2 rounded-md outline-none' type="text" />

              <label className='text-sm text-gray-300 mt-2'>Email</label>
              <input className='bg-[#2a2755] p-2 rounded-md outline-none' type="email" />
            </div>

            {/* Avatar Upload */}
            <div className='w-1/2 flex items-center justify-center border border-dashed border-gray-500 rounded-xl'>
              Drop Avatar
            </div>

          </div>
        </div>

        {/* Notifications */}
        <div>
          <h2 className='text-lg font-semibold mb-2'>Notifications</h2>
          <div className='flex gap-4'>
            <button className='bg-purple-700 px-4 py-2 rounded-lg'>Daily Quest</button>
            <button className='bg-purple-700 px-4 py-2 rounded-lg'>Level Up</button>
          </div>
        </div>

        {/* Achievements */}
        <div>
          <h2 className='text-lg font-semibold mb-2'>Achievements</h2>
          <div className='flex gap-3 overflow-x-auto'>
            <div className='w-16 h-16 bg-purple-800 rounded-lg'></div>
            <div className='w-16 h-16 bg-purple-800 rounded-lg'></div>
            <div className='w-16 h-16 bg-purple-800 rounded-lg'></div>
          </div>
        </div>

        {/* Danger Zone */}
        <div>
          <h2 className='text-red-500 font-bold'>Danger Zone</h2>
          <button className='bg-red-700 px-4 py-2 rounded-lg mt-2'>
            Delete Account
          </button>
        </div>

      </div>
    </div>
  )
}