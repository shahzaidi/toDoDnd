import React from "react";
import { useTasks } from "../context/TaskContext";

const TaskItem = React.memo(({ task, index, provided }) => {
  const { toggleTask, deleteTask } = useTasks();

  const handleToggle = () => toggleTask(task.id);
  const handleDelete = () => deleteTask(task.id);

  return (
    <div
      ref={provided.innerRef}
      {...provided.draggableProps}
      {...provided.dragHandleProps}
      className={`task-item ${task.completed ? "completed" : ""}`}
    >
      <div className="task-content">
        <input
          type="checkbox"
          checked={task.completed}
          onChange={handleToggle}
          className="task-checkbox"
        />
        <span className="task-text">{task.text}</span>
      </div>

      <button
        onClick={handleDelete}
        className="delete-btn"
        aria-label="Delete task"
      >
        ×
      </button>
    </div>
  );
});

export default TaskItem;
