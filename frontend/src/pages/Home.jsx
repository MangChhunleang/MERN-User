import React from 'react'
import { Link } from 'react-router-dom';

function Home({ user, error }) {
  return (
    <div className='min-h-screen flex items-center justify-center'>
      <div className='w-full bg-white border border-gray-500 rounded-lg shadow-lg p-8 text-center max-w-lg'>
        {error && <p className='text-red-500 mb-4 text-sm'> {error}</p>}
        {user ? (
          <div>
            <h2 className='text-2xl font-bold mb-4 text-gray-800'>Welcome, {user.username}</h2>
            <p>Email: {user.email}</p>
          </div>
        ) : (
          <div>
            <h2 className='text-2xl font-bold mb-6 text-gray-800'>Welcome</h2>
            <p className='text-2xl font-bold mb-6 text-gray-800'>Please log in or register</p>
            <div className='flex flex-col space-y-4'>
              <Link to='/login' className='w-full text-white bg-blue-500 p-3 rounded-md hover:bg-blue-600 font-medium'>
                Login
              </Link>
              <Link to='/register' className='w-full text-gray-800 bg-gray-200 p-3 rounded-md hover:bg-gray-300 font-medium'>
                Register
              </Link>
            </div>
          </div>

        )}
      </div>
    </div>
  )
}

export default Home;