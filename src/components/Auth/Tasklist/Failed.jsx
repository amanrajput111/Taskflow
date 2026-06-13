import React from 'react'

const Failed = ({ data }) => {
  return (
    <div
      style={{ borderLeft: '3px solid #EF4444' }}
      className='flex-shrink-0 w-72 bg-white rounded-xl border border-gray-100 shadow-sm p-5 hover:-translate-y-1 transition-transform duration-200'
    >
      {/* Meta row */}
      <div className='flex items-center justify-between mb-3'>
        <span className='text-xs font-medium bg-red-50 text-red-500 px-2.5 py-1 rounded-full'>
          {data.category}
        </span>
        <span className='text-xs text-gray-400'>{data.taskDate}</span>
      </div>

      {/* Status badge */}
      <span className='inline-block text-xs font-medium text-red-400 bg-red-50 px-2 py-0.5 rounded mb-3'>
        Failed
      </span>

      {/* Content */}
      <h3 className='text-sm font-semibold text-gray-900 leading-snug mb-2'>{data.taskTitle}</h3>
      <p className='text-xs text-gray-400 leading-relaxed mb-5'>{data.taskDescription}</p>

      {/* Status indicator */}
      <div className='flex items-center gap-1.5 text-xs text-red-400 font-medium'>
        <svg className='w-3.5 h-3.5' fill='currentColor' viewBox='0 0 20 20'>
          <path fillRule='evenodd' d='M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z' clipRule='evenodd' />
        </svg>
        Task Failed
      </div>
    </div>
  )
}

export default Failed