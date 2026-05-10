import React, { useState } from "react";

export default function Task({ task, onUpdate,onDeleteTask }) {
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(task.text); 

  let Taskcontent;
  if (isEditing) {
    Taskcontent = (
      <>
        <input
          className="border rounded"
          type="text"
          value={editText}
          onChange={(e) => setEditText(e.target.value)}
        />

        <button
        className="bg-blue-500 p-2 rounded text-white cursor-pointer"
      onClick={() => {
  onUpdate({ ...task, text: editText });
  setIsEditing(false);
}}
          
          
        >
          Save
        </button>
      </>
    );
  } else {
    Taskcontent = (
      <>
        <span>{task.text}</span>
        <button
          onClick={() => setIsEditing(task.text)}
          className="bg-green-500 p-2 text-white rounded cursor-pointer"
        >
          Editt
        </button>
      </>
    );
  }
  return (
    <div className="flex gap-1 items-center mt-1.5">
      <input type="checkbox"  value={task.text} onChange={(e) => setEditText({done:e.target.checked})}/>
      {Taskcontent}

      <button onClick={()=>onDeleteTask(task.id)} className="bg-red-500 p-2 text-white rounded cursor-pointer">
        Delete
      </button>
    </div>
  );
}
