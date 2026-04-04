import React, { useState } from 'react'

const LoginPage = () => {
  const [login,setlogin] = useState<boolean>(false);
  const handleLoginState = ()=>{
    setlogin(!login);
    console.log("Your state is changes",login)
  }
  return (
    <div className="h-screen flex items-center justify-center bg-gradient-to-br from-black via-purple-900 to-black">

      {login?
        <div className="relative w-[420px] p-6 rounded-2xl border border-purple-500 bg-[#0f0f1a] shadow-[0_0_40px_rgba(168,85,247,0.4)]">

        {/* Title */}
        <h1 className="text-center text-2xl font-bold text-gray-200 tracking-wide">
          System Window
        </h1>
        {login?<h1 className='bg-pink-400'>Hello mf</h1>:<h2 className='bg-red-400'>Bye mf</h2>}

        {/* Inputs */}
        <div className="mt-10 space-y-6">
          <input
            type="text"
            placeholder="Enter Hunter ID"
            className="w-full h-12 px-4 rounded-lg bg-gray-700 text-white placeholder-gray-300 border border-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-500"
          />

          <input
            type="password"
            placeholder="Access Key"
            className="w-full h-12 px-4 rounded-lg bg-gray-700 text-white placeholder-gray-300 border border-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-500"
          />
        </div>

        {/* Button */}
        <div className="flex justify-center mt-10">
          <button className="px-10 py-3 rounded-xl bg-gradient-to-r from-yellow-500 to-yellow-300 text-black font-bold shadow-lg hover:scale-105 transition">
            ARISE
          </button>

        </div>
        <button onClick={handleLoginState} className='text-white'>New User Signup</button>

      </div>
      
      : 
       <div className="relative w-[420px] p-6 rounded-2xl border border-purple-500 bg-[#0f0f1a] shadow-[0_0_40px_rgba(168,85,247,0.4)]">

        {/* Title */}
        <h1 className="text-center text-2xl font-bold text-gray-200 tracking-wide">
          New Hunter Signup Here
        </h1>
        {login?<h1 className='bg-pink-400'>Hello mf</h1>:<h2 className='bg-red-400'>Bye mf</h2>}

        {/* Inputs */}
        <div className="mt-10 space-y-6">
           <input
            type="text"
            placeholder="Enter your mail id"
            className="w-full h-12 px-4 rounded-lg bg-gray-700 text-white placeholder-gray-300 border border-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-500"
          />


          <input
            type="text"
            placeholder="Enter Hunter ID"
            className="w-full h-12 px-4 rounded-lg bg-gray-700 text-white placeholder-gray-300 border border-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-500"
          />

          <input
            type="password"
            placeholder="Access Key"
            className="w-full h-12 px-4 rounded-lg bg-gray-700 text-white placeholder-gray-300 border border-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-500"
          />

           <input
            type="password"
            placeholder="Confirm Your Access Key"
            className="w-full h-12 px-4 rounded-lg bg-gray-700 text-white placeholder-gray-300 border border-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-500"
          />
        </div>

        {/* Button */}
        <div className="flex justify-center mt-10">
          <button className="px-10 py-3 rounded-xl bg-gradient-to-r from-yellow-500 to-yellow-300 text-black font-bold shadow-lg hover:scale-105 transition">
            ARISE
          </button>

        </div>
        <button onClick={handleLoginState} className='text-white'>New User Signup</button>

      </div>
     
     }

    

    </div>
  )
}

export default LoginPage;