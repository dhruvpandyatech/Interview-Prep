import React from 'react'

const SignUp = () => {
  return (
    <div className='flex justify-center items-center min-h-screen bg-gray-100'>
    <div className='w-80 p-6 border border-gray-300 h-100 rounded-lg shadow-md bg-white '>
            <h2 className=' mb-2 font-medium'>Enter your UserName</h2>
        <input type="email" placeholder='Enter Username' className=' border border-gray-500 rounded-md p-2 mb-4 focus:outline-none focus:ring-2 focus:ring-blue-500 '/>
            <h2 className=' mb-2 font-medium'>Enter your Email</h2>
        <input type="email" placeholder='Enter email' className=' border border-gray-500 rounded-md p-2 mb-4 focus:outline-none focus:ring-2 focus:ring-blue-500 '/>


        <h2 className='mb-2 font-md'>Enter your Password</h2>
        <input type="password" placeholder='Enter password' className=' border border-gray-500 rounded-md p-2 mb-4 focus:outline-none focus:ring-2 focus:ring-blue-500 ' />
        <div className='flex justify-center'>
        <button className='mt-4 bg-blue-600 h-10 w-20 rounded-md hover:bg-blue-700' >
            Sign Up
        </button>
        </div>
    </div>
        
    </div>
  )
}

export default SignUp