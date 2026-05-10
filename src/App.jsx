import AddTask from "./AddTask";
import React, { useState } from "react";
import TaskList from "./TaskList";
const iniTialTask = [
  { id: 0, text: "The Bug Hunters Brigade", done: true },
  { id: 1, text: "Code, Debug & Conquer", done: false },
  { id: 2, text: "Beyond The Algorithm", done: false },
];
let nextId = 3;

export default function App() {
  const [task, setTask] = useState(iniTialTask);
  function handleTask(text) {
    setTask([...task, { id: nextId++, text: text, done: false }]);
  }
  function handleUpdateTask(onUpdateTask) {
    setTask(
      task.map((t) => {
        if (t.id === onUpdateTask.id) {
          return onUpdateTask;
        } else {
          return t;
        }
      }),
    );
  }
  function handleDeleteTask(id){
setTask(task.filter(t=>t.id !== id));
  }
  return (
    <div className="flex flex-col items-center justify-center mt-5">
      <AddTask onAddTask={handleTask} />
      <TaskList task={task} onUpdateTask={handleUpdateTask}  
      onDeleteTask={handleDeleteTask}/>
    </div>
  );
}
