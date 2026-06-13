import React from 'react'

const CompleteTask = ({ data }) => {
  return (
    <div
      style={{ borderLeft: '3px solid #10B981' }}
      className='flex-shrink-0 w-72 bg-white rounded-xl border border-gray-100 shadow-sm p-5 hover:-translate-y-1 transition-transform duration-200'
    >
      {/* Meta row */}
      <div className='flex items-center justify-between mb-3'>
        <span className='text-xs font-medium bg-emerald-50 text-emerald-600 px-2.5 py-1 rounded-full'>
          {data.category}
        </span>
        <span className='text-xs text-gray-400'>{data.taskDate}</span>
      </div>

      {/* Status badge */}
      <span className='inline-block text-xs font-medium text-emerald-500 bg-emerald-50 px-2 py-0.5 rounded mb-3'>
        Completed
      </span>

      {/* Content */}
      <h3 className='text-sm font-semibold text-gray-900 leading-snug mb-2'>{data.taskTitle}</h3>
      <p className='text-xs text-gray-400 leading-relaxed mb-5'>{data.taskDescription}</p>

      {/* Status indicator */}
      <div className='flex items-center gap-1.5 text-xs text-emerald-600 font-medium'>
        <svg className='w-3.5 h-3.5' fill='currentColor' viewBox='0 0 20 20'>
          <path fillRule='evenodd' d='M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z' clipRule='evenodd' />
        </svg>
        Task Completed
      </div>
    </div>
  )
}

export default CompleteTask