import { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState(() => {
    const savedTasks = localStorage.getItem("tasks");
    return savedTasks ? JSON.parse(savedTasks) : [];
  });

  // Save tasks to localStorage whenever tasks change
  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  // Add a new task
  const addTask = () => {
    if (task.trim() === "") {
      return;
    }

    const newTask = {
      text: task,
      completed: false,
    };

    setTasks([...tasks, newTask]);
    setTask("");
  };

  // Delete a task
  const deleteTask = (index) => {
    const updatedTasks = tasks.filter((_, i) => i !== index);
    setTasks(updatedTasks);
  };

  // Done / Undo a task
  const toggleTask = (index) => {
    const updatedTasks = tasks.map((item, i) => {
      if (i === index) {
        return {
          ...item,
          completed: !item.completed,
        };
      }

      return item;
    });

    setTasks(updatedTasks);
  };

  // Reset all tasks
  const resetTasks = () => {
    setTasks([]);
  };

  // Add task when Enter key is pressed
  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      addTask();
    }
  };

  return (
    <div className="app">
      <div className="todo-container">

        <h1>📝 To-Do App</h1>

        <div className="input-section">
          <input
            type="text"
            placeholder="Enter a task..."
            value={task}
            onChange={(e) => setTask(e.target.value)}
            onKeyDown={handleKeyDown}
          />

          <button className="add-btn" onClick={addTask}>
            Add
          </button>
        </div>

        <div className="table-header">
          <span>S.No.</span>
          <span>Task</span>
          <span>Action</span>
        </div>

        <div className="task-list">
          {tasks.map((item, index) => (
            <div className="task-row" key={index}>

              <span className="serial-number">
                {index + 1}
              </span>

              <span
                className={
                  item.completed
                    ? "task-text completed"
                    : "task-text"
                }
              >
                {item.text}
              </span>

              <span className="actions">
                <button
                  className="done-btn"
                  onClick={() => toggleTask(index)}
                >
                  {item.completed ? "Undo" : "Done"}
                </button>

                <button
                  className="delete-btn"
                  onClick={() => deleteTask(index)}
                >
                  Delete
                </button>
              </span>

            </div>
          ))}
        </div>

        <button className="reset-btn" onClick={resetTasks}>
          Reset All
        </button>

      </div>
    </div>
  );
}

export default App;