import React, { useMemo, useCallback } from "react";
import { DragDropContext, Droppable } from '@hello-pangea/dnd';
import { useTasks } from "../context/TasksContext";
import TaskItem from "./TaskItem";


export default function TaskList({ filter }) {
const { tasks, reorderTasks } = useTasks();


const filtered = useMemo(() => {
if (filter === "completed") return tasks.filter(t => t.completed);
if (filter === "pending") return tasks.filter(t => !t.completed);
return tasks;
}, [tasks, filter]);


const onDragEnd = useCallback((result) => {
if (!result.destination) return;
if (result.destination.index === result.source.index) return;
reorderTasks(result.source.index, result.destination.index);
}, [reorderTasks]);


return (
<DragDropContext onDragEnd={onDragEnd}>
<Droppable droppableId="tasks">
{(provided) => (
<div ref={provided.innerRef} {...provided.droppableProps}>
{filtered.map((task, idx) => (
<TaskItem key={task.id} task={task} index={idx} />
))}
{provided.placeholder}
</div>
)}
</Droppable>
</DragDropContext>
);
}