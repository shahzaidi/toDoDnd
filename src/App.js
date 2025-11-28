import React from "react";
import { TaskProvider } from "./context/TaskContext";
import AddTask from "./components/AddTask";
import TaskList from "./components/TaskList";
import FilterTasks from "./components/FilterTasks";
import ThemeToggle from "./components/ThemeToggle";
import "./styles/App.css";

function App() {
  return (
    <TaskProvider>
      <div className="app">
        <header className="app-header">
          <h1>Task Manager</h1>
          <ThemeToggle />
        </header>

        <main className="app-main">
          <AddTask />
          <FilterTasks />
          <TaskList />
        </main>

        <footer className="app-footer">
          <p>Total tasks managed with ❤️</p>
        </footer>
      </div>
    </TaskProvider>
  );
}

export default App;
