import React from 'react'

const AcceptTask = ({ data }) => {
  return (
    <div
      style={{ borderLeft: '3px solid #F59E0B' }}
      className='flex-shrink-0 w-72 bg-white rounded-xl border border-gray-100 shadow-sm p-5 hover:-translate-y-1 transition-transform duration-200'
    >
      {/* Meta row */}
      <div className='flex items-center justify-between mb-3'>
        <span className='text-xs font-medium bg-amber-50 text-amber-600 px-2.5 py-1 rounded-full'>
          {data.category}
        </span>
        <span className='text-xs text-gray-400'>{data.taskDate}</span>
      </div>

      {/* Status badge */}
      <span className='inline-block text-xs font-medium text-amber-500 bg-amber-50 px-2 py-0.5 rounded mb-3'>
        In Progress
      </span>

      {/* Content */}
      <h3 className='text-sm font-semibold text-gray-900 leading-snug mb-2'>{data.taskTitle}</h3>
      <p className='text-xs text-gray-400 leading-relaxed mb-5'>{data.taskDescription}</p>

      {/* Actions */}
      <div className='flex gap-2'>
        <button className='flex-1 text-xs font-medium bg-emerald-600 text-white py-2 rounded-lg hover:bg-emerald-700 transition active:scale-95'>
          Mark Complete
        </button>
        <button className='flex-1 text-xs font-medium border border-gray-200 text-gray-500 py-2 rounded-lg hover:bg-gray-50 transition active:scale-95'>
          Mark Failed
        </button>
      </div>
    </div>
  )
}

export default AcceptTask