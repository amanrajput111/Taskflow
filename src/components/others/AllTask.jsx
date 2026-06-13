import React, { useContext } from 'react'
import { AuthContext } from '../../context/AuthProvider'

const AllTask = () => {
  const [userdata] = useContext(AuthContext)

  return (
    <div className='bg-white rounded-xl border border-gray-100'>

      {/* Header */}
      <div className='px-6 py-4 border-b border-gray-100'>
        <h2 className='text-sm font-semibold text-gray-900'>Team Overview</h2>
      </div>

      {/* Column headers */}
      <div className='grid grid-cols-5 gap-4 px-6 py-3 bg-gray-50 border-b border-gray-100'>
        {['Employee', 'New', 'Active', 'Completed', 'Failed'].map(col => (
          <span key={col} className='text-xs font-medium text-gray-400 uppercase tracking-wide'>{col}</span>
        ))}
      </div>

      {/* Rows */}
      {userdata && Array.isArray(userdata) && userdata.map((elem, idx) => (
        <div key={idx} className='grid grid-cols-5 gap-4 px-6 py-4 border-b border-gray-50 last:border-b-0 hover:bg-gray-50 transition'>
          <span className='text-sm font-medium text-gray-800'>{elem.firstName}</span>
          <span className='text-sm font-semibold text-indigo-600'>{elem.taskCounts.newTask}</span>
          <span className='text-sm font-semibold text-amber-500'>{elem.taskCounts.active}</span>
          <span className='text-sm font-semibold text-emerald-600'>{elem.taskCounts.completed}</span>
          <span className='text-sm font-semibold text-red-500'>{elem.taskCounts.failed}</span>
        </div>
      ))}

    </div>
  )
}

export default AllTask