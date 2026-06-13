import React from 'react'
import Navbar from '../../others/Navbar'
import TaskNum from '../../others/TaskNum'
import Task from '../Tasklist/Task'

const EmployeeDashboard = (props) => {
  if (!props.data) {
    return (
      <div className='min-h-screen bg-gray-50'>
        <Navbar />
        <div className='flex items-center justify-center h-[80vh]'>
          <div className='text-center'>
            <div className='text-3xl mb-3'>🔍</div>
            <p className='text-sm font-medium text-gray-700'>No employee profile found</p>
            <p className='text-xs text-gray-400 mt-1'>Your email is not linked to any employee account.</p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className='min-h-screen bg-gray-50'>
      <Navbar data={props.data} />
      <div className='max-w-5xl mx-auto px-8 py-10'>
        <div className='mb-8'>
          <h1 className='text-xl font-semibold text-gray-900'>My Tasks</h1>
          <p className='text-sm text-gray-400 mt-1'>Here's what's on your plate today</p>
        </div>
        <TaskNum data={props.data} />
        <Task data={props.data} />
      </div>
    </div>
  )
}

export default EmployeeDashboard