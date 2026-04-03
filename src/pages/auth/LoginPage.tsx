import React from 'react'

const LoginPage = () => {
  return (
    <>
    <div className='px-[25rem] py-[7rem]'>

        <div className='bg-purple-800 h-[27rem] w-[30rem] pl-8 '>
            <h1 className='font-extrabold text-3xl pl-20'>System Window</h1>
            <input type="text" className='block mt-[5rem]' placeholder='Enter your Hunter Id' />
            <input type="text" className='block' placeholder='Access key' />
            <button>Arise</button>


        </div>
        
    </div>
    </>
  )
}

export default LoginPage