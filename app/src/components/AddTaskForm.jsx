import React, { useState, useCallback } from "react";
import { useTasks } from "../context/TasksContext";
import "./Style/AddTaskForm.css";

export default function AddTaskForm() {
  const { addTask } = useTasks();
  const [text, setText] = useState("");
  const [error, setError] = useState("");

  const onSubmit = useCallback(
    (e) => {
      e.preventDefault();
      if (!text.trim()) {
        setError("Task can't be empty");
        return;
      }
      addTask(text);
      setText("");
      setError("");
    },
    [text, addTask]
  );

  return (
    <div className="add-task-container">
      <form onSubmit={onSubmit} className="w-full flex gap-3 items-center">
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          className="task-input"
          placeholder="Add a new task..."
        />
        <button type="submit" className="add-button">
          Add Task
        </button>
        {error && <div className="error-message">{error}</div>}
      </form>
    </div>
  );
}