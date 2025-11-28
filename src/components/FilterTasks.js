import React from "react";
import { useTasks } from "../context/TaskContext";

const FilterTasks = React.memo(() => {
  const { filter, setFilter } = useTasks();

  const filters = [
    { key: "all", label: "All" },
    { key: "pending", label: "Pending" },
    { key: "completed", label: "Completed" },
  ];

  return (
    <div className="filter-buttons">
      {filters.map(({ key, label }) => (
        <button
          key={key}
          onClick={() => setFilter(key)}
          className={`filter-btn ${filter === key ? "active" : ""}`}
        >
          {label}
        </button>
      ))}
    </div>
  );
});

export default FilterTasks;
