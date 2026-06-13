import React from 'react'
import AcceptTask from './AcceptTask'
import Newtask from './Newtask'
import CompleteTask from './CompleteTask'
import Failed from './Failed'

const Task = ({ data }) => {
  return (
    <div>
      <h2 className='text-sm font-semibold text-gray-900 mb-4'>Task Board</h2>
      <div id='tasklist' className='flex gap-4 overflow-x-auto pb-4'>
        {data.tasks.map((elme, idx) => {
          if (elme.active)    return <AcceptTask   key={idx} data={elme} />
          if (elme.newTask)   return <Newtask      key={idx} data={elme} />
          if (elme.completed) return <CompleteTask key={idx} data={elme} />
          if (elme.failed)    return <Failed       key={idx} data={elme} />
          return null
        })}
      </div>
    </div>
  )
}

export default Task