import React, { useCallback } from "react";
import { useTasks } from "../context/TasksContext";


export default function ClearAll() {
const { tasks, setTasks } = useTasks();
const clearAll = useCallback(() => {
if (!tasks.length) return;
if (window.confirm("Delete all tasks?")) setTasks([]);
}, [tasks, setTasks]);


return (
<button onClick={clearAll} className="clear-all-button" >Clear All</button>
);
}