import React, { useState, useCallback } from "react";
import { useTasks } from "../context/TaskContext";

const AddTask = React.memo(() => {
  const [inputValue, setInputValue] = useState("");
  const { addTask } = useTasks();

  const handleSubmit = useCallback(
    (e) => {
      e.preventDefault();

      addTask(inputValue);
      setInputValue("");
    },
    [inputValue, addTask]
  );

  const handleChange = useCallback((e) => {
    setInputValue(e.target.value);
  }, []);

  return (
    <form onSubmit={handleSubmit} className="add-task-form">
      <div className="input-group">
        <input
          type="text"
          value={inputValue}
          onChange={handleChange}
          placeholder="Add a new task..."
          className="task-input"
        />
        <button type="submit" className="add-btn" disabled={!inputValue.trim()}>
          Add Task
        </button>
      </div>
      {/* {inputValue.trim() && (
        <small className="validation-message">Task cannot be empty</small>
      )} */}
    </form>
  );
});

export default AddTask;
