import React from 'react'

const StatCard = ({ value, label, color, dot }) => (
  <div className='bg-white rounded-xl border border-gray-100 px-6 py-5 flex-1'>
    <div className='flex items-center gap-2 mb-3'>
      <span className={`w-2 h-2 rounded-full flex-shrink-0 ${dot}`}></span>
      <span className='text-xs font-medium text-gray-400 uppercase tracking-wide'>{label}</span>
    </div>
    <div className={`text-3xl font-bold ${color}`}>{value}</div>
  </div>
)

const TaskNum = ({ data }) => {
  return (
    <div className='flex gap-4 mb-8'>
      <StatCard value={data.taskCounts.newTask}   label='New Tasks'   color='text-indigo-600'  dot='bg-indigo-400' />
      <StatCard value={data.taskCounts.active}    label='In Progress' color='text-amber-500'   dot='bg-amber-400' />
      <StatCard value={data.taskCounts.completed} label='Completed'   color='text-emerald-600' dot='bg-emerald-400' />
      <StatCard value={data.taskCounts.failed}    label='Failed'      color='text-red-500'     dot='bg-red-400' />
    </div>
  )
}

export default TaskNum