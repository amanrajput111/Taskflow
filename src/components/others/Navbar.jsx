import React from 'react'
import { UserButton, useUser } from '@clerk/clerk-react'

const Navbar = (props) => {
  const { user } = useUser()
  const name = props.data?.firstName || user?.firstName || 'there'

  return (
    <nav className='bg-white border-b border-gray-100 px-8 py-4 flex items-center justify-between'>
      {/* Brand */}
      <div className='flex items-center gap-2.5'>
        <div className='w-7 h-7 bg-indigo-600 rounded-md flex items-center justify-center flex-shrink-0'>
          <span className='text-white text-xs font-bold'>T</span>
        </div>
        <span className='text-base font-semibold text-gray-900'>TaskFlow</span>
      </div>

      {/* User area */}
      <div className='flex items-center gap-4'>
        <span className='text-sm text-gray-500'>
          Hello, <span className='font-medium text-gray-900'>{name}</span>
        </span>
        <UserButton afterSignOutUrl='/' />
      </div>
    </nav>
  )
}

export default Navbar