import React, { createContext, useCallback, useMemo, useContext } from "react";
import useLocalStorage from "../hooks/useLocalStorage";


const TasksContext = createContext(null);


export function useTasks() {
return useContext(TasksContext);
}


export function TasksProvider({ children }) {
const [tasks, setTasks] = useLocalStorage("tasks", []);


const addTask = useCallback((text) => {
setTasks((prev) => [
...prev,
{ id: Date.now().toString(), text: text.trim(), completed: false },
]);
}, [setTasks]);


const toggleTask = useCallback((id) => {
setTasks((prev) => prev.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
}, [setTasks]);


const deleteTask = useCallback((id) => {
setTasks((prev) => prev.filter(t => t.id !== id));
}, [setTasks]);


const reorderTasks = useCallback((startIndex, endIndex) => {
setTasks((prev) => {
const result = Array.from(prev);
const [removed] = result.splice(startIndex, 1);
result.splice(endIndex, 0, removed);
return result;
});
}, [setTasks]);


const value = useMemo(() => ({ tasks, addTask, toggleTask, deleteTask, reorderTasks, setTasks }), [tasks, addTask, toggleTask, deleteTask, reorderTasks]);


return <TasksContext.Provider value={value}>{children}</TasksContext.Provider>;
}