import React from "react";
import { Draggable } from '@hello-pangea/dnd';
import { useTasks } from "../context/TasksContext";
import './Style/TaskItem.css';

export default function TaskItem({ task, index }) {
const { toggleTask, deleteTask } = useTasks();

return (
<Draggable draggableId={task.id} index={index}>
{(provided, snapshot) => (
<div
ref={provided.innerRef}
{...provided.draggableProps}
{...provided.dragHandleProps}
className={`task-item ${snapshot.isDragging ? "task-dragging" : ""}`}
>
<div className="task-content">
<input type="checkbox" checked={task.completed} onChange={() => toggleTask(task.id)} className="task-checkbox" />
<div className={`task-text ${task.completed ? "task-completed" : ""}`}>{task.text}</div>
</div>
<button onClick={() => deleteTask(task.id)} className="task-delete-btn">
Delete
</button>
</div>
)}
</Draggable>
);
}