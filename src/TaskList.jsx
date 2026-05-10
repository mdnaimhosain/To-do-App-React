import React from 'react'
import Task from './Task'

export default function TaskList({task, onUpdateTask, onDeleteTask}) {
  return (
    <div>
      {task.map((text) => (
        <Task key={text.id} task={text} onUpdate={onUpdateTask} onDeleteTask={onDeleteTask}/>
      ))}
    </div>
  )
}
