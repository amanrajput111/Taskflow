import React from 'react'
import Navbar from '../../others/Navbar'
import CreateTask from '../../others/CreateTask'
import AllTask from '../../others/AllTask'

const AdminDashboard = () => {
  return (
    <div className='min-h-screen bg-gray-50'>
      <Navbar />
      <div className='max-w-5xl mx-auto px-8 py-10'>
        <div className='mb-8'>
          <h1 className='text-xl font-semibold text-gray-900'>Admin Dashboard</h1>
          <p className='text-sm text-gray-400 mt-1'>Manage tasks and monitor your team</p>
        </div>
        <CreateTask />
        <AllTask />
      </div>
    </div>
  )
}

export default AdminDashboard