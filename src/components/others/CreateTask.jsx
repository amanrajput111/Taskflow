import React, { useState } from 'react'
import { useContext } from 'react'
import { AuthContext } from '../../context/AuthProvider'

function CreateTask() {
  const [userData, setUserData] = useContext(AuthContext)

  const [taskTitle, setTaskTitle] = useState("")
  const [taskDate, setTaskDate] = useState("")
  const [assignTo, setAssignTo] = useState("")
  const [category, setCategory] = useState("")
  const [taskdescription, setTaskDescription] = useState("")

  const submitHandler = (e) => {
    e.preventDefault()

    const task = {
      taskTitle,
      taskDescription: taskdescription,
      taskDate,
      category,
      active: false,
      newTask: true,
      failed: false,
      completed: false,
    }

    const updatedData = userData.map((elem) => {
      if (assignTo === elem.firstName) {
        return {
          ...elem,
          tasks: [...elem.tasks, task],
          taskCounts: { ...elem.taskCounts, newTask: elem.taskCounts.newTask + 1 },
        }
      }
      return elem
    })

    setUserData(updatedData)

    setTaskTitle('')
    setCategory('')
    setAssignTo('')
    setTaskDate('')
    setTaskDescription('')
  }

  const inputClass = 'border border-gray-200 rounded-lg px-3 py-2.5 text-sm text-gray-900 bg-white outline-none focus:border-indigo-400 focus:ring-2 focus:ring-indigo-50 transition placeholder:text-gray-300'
  const labelClass = 'text-xs font-medium text-gray-500 uppercase tracking-wide mb-1'

  return (
    <div className='bg-white rounded-xl border border-gray-100 p-6 mb-5'>
      <h2 className='text-sm font-semibold text-gray-900 mb-5'>Create New Task</h2>

      <form onSubmit={submitHandler} className='grid grid-cols-2 gap-4'>

        <div className='flex flex-col gap-1'>
          <label className={labelClass}>Task Title</label>
          <input
            value={taskTitle}
            onChange={e => setTaskTitle(e.target.value)}
            className={inputClass}
            type="text"
            placeholder='e.g. Update homepage design'
            required
          />
        </div>

        <div className='flex flex-col gap-1'>
          <label className={labelClass}>Assign To</label>
          <input
            value={assignTo}
            onChange={e => setAssignTo(e.target.value)}
            className={inputClass}
            type="text"
            placeholder="Employee's first name"
            required
          />
        </div>

        <div className='flex flex-col gap-1'>
          <label className={labelClass}>Category</label>
          <input
            value={category}
            onChange={e => setCategory(e.target.value)}
            className={inputClass}
            type="text"
            placeholder='e.g. Design, Development'
            required
          />
        </div>

        <div className='flex flex-col gap-1'>
          <label className={labelClass}>Due Date</label>
          <input
            value={taskDate}
            onChange={e => setTaskDate(e.target.value)}
            className={inputClass}
            type="date"
            required
          />
        </div>

        <div className='flex flex-col gap-1 col-span-2'>
          <label className={labelClass}>Description</label>
          <textarea
            value={taskdescription}
            onChange={e => setTaskDescription(e.target.value)}
            className={`${inputClass} resize-none h-20`}
            placeholder='Describe the task in detail…'
            required
          />
        </div>

        <div className='col-span-2 pt-1'>
          <button
            type='submit'
            className='bg-indigo-600 text-white text-sm font-medium px-5 py-2.5 rounded-lg hover:bg-indigo-700 transition active:scale-95'
          >
            Create Task
          </button>
        </div>

      </form>
    </div>
  )
}

export default CreateTask