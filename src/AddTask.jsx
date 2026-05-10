import React, { useState } from "react";
import Task from "./Task";

export default function AddTask({ onAddTask }) {
  const [text, setText] = useState("");
  function name(e){
    setText(e.target.value)
  }
  return (
    <div>
      <h1 className="flex items-center justify-center text-2xl font-bold mb-2 text-blue-500">
        To do app
      </h1>
      <div className="flex gap-2">
        <input
          value={text} onChange={name}
          
          className="border rounded p-2"
          type="text"
          placeholder="add to task"
        />
        <button
          onClick={() => {
            onAddTask(text)
          setText("")
          }
            
          } 
          className="bg-blue-500 text-white p-2 rounded cursor-pointer"
        >
          Add
        </button>
      </div>
    </div>
  );
}
