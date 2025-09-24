import React, { useState } from "react";
import { TasksProvider, useTasks } from "./context/TasksContext";
import AddTaskForm from "./components/AddTaskForm";
import TaskList from "./components/TaskList";
import ClearAll from "./components/ClearAll";
import useTheme from "./theme/useTheme";
import "./index.css";

function AppContent() {
  const [filter, setFilter] = useState("all");
  const [theme, toggleTheme] = useTheme();
  const { tasks } = useTasks();

  return (
    <div className={`app-container ${theme}`}>
      <div className="main-wrapper">
        <header className="header">
          <h1 className="header-title">Task Manager</h1>
          <div className="header-controls">
            <div className="task-count">{tasks.length} Tasks</div>
            <button onClick={toggleTheme} className="theme-toggle">
              {theme === "dark" ? "Light" : "Dark"}
            </button>
          </div>
        </header>

        <main className="task-card">
          <AddTaskForm />

          <div className="filter-group">
            <button
              onClick={() => setFilter("all")}
              className={`filter-button ${filter === "all" ? "active" : ""}`}
            >
              All
            </button>
            <button
              onClick={() => setFilter("pending")}
              className={`filter-button ${filter === "pending" ? "active" : ""}`}
            >
              Pending
            </button>
            <button
              onClick={() => setFilter("completed")}
              className={`filter-button ${filter === "completed" ? "active" : ""}`}
            >
              Completed
            </button>
          </div>

          <div className="task-list-container">
            <TaskList filter={filter} />
          </div>

          <div className="footer-info">
            <div>{tasks.filter((t) => !t.completed).length} Pending</div>
            <ClearAll />
          </div>
        </main>

        <footer className="footer">
          Copyright @ 2025 Task-Manager | Developed by Ravi Prakash
        </footer>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <TasksProvider>
      <AppContent />
    </TasksProvider>
  );
}