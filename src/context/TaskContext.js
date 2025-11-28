import React, { createContext, useContext, useCallback, useMemo } from "react";
import { useLocalStorage } from "../hooks/useLocalStorage";

const TaskContext = createContext();

export const useTasks = () => {
  const context = useContext(TaskContext);
  if (!context) {
    throw new Error("useTasks must be used within a TaskProvider");
  }
  return context;
};

export const TaskProvider = ({ children }) => {
  const [tasks, setTasks] = useLocalStorage("tasks", []);
  const [filter, setFilter] = useLocalStorage("taskFilter", "all");

  // Add task with validation
  const addTask = useCallback(
    (text) => {
      if (!text || text.trim() === "") return;

      const newTask = {
        id: Date.now().toString(),
        text: text.trim(),
        completed: false,
        createdAt: new Date().toISOString(),
      };

      setTasks((prevTasks) => [newTask, ...prevTasks]);
    },
    [setTasks]
  );

  // Toggle task completion
  const toggleTask = useCallback(
    (id) => {
      setTasks((prevTasks) =>
        prevTasks.map((task) =>
          task.id === id ? { ...task, completed: !task.completed } : task
        )
      );
    },
    [setTasks]
  );

  // Delete task
  const deleteTask = useCallback(
    (id) => {
      setTasks((prevTasks) => prevTasks.filter((task) => task.id !== id));
    },
    [setTasks]
  );

  // Reorder tasks (for drag and drop)
  const reorderTasks = useCallback(
    (startIndex, endIndex) => {
      setTasks((prevTasks) => {
        const result = Array.from(prevTasks);
        const [removed] = result.splice(startIndex, 1);
        result.splice(endIndex, 0, removed);
        return result;
      });
    },
    [setTasks]
  );

  // Filter tasks
  const filteredTasks = useMemo(() => {
    switch (filter) {
      case "completed":
        return tasks.filter((task) => task.completed);
      case "pending":
        return tasks.filter((task) => !task.completed);
      default:
        return tasks;
    }
  }, [tasks, filter]);

  const value = useMemo(
    () => ({
      tasks,
      filteredTasks,
      filter,
      addTask,
      toggleTask,
      deleteTask,
      reorderTasks,
      setFilter,
    }),
    [
      tasks,
      filteredTasks,
      filter,
      addTask,
      toggleTask,
      deleteTask,
      reorderTasks,
      setFilter,
    ]
  );

  return <TaskContext.Provider value={value}>{children}</TaskContext.Provider>;
};
