import { useState } from "react";
import "./App.css";

function App() {
  const [tasks, setTasks] = useState([]);
  const [text, setText] = useState("");

  // Add Task
  const addTask = () => {
    if (text.trim() !== "") {
      const newTask = { id: Date.now(), text, completed: false };
      setTasks([newTask, ...tasks]);
      setText("");
    }
  };

  // Toggle Complete / Undo
  const toggleTask = (id) => {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  };

  // Delete Task
  const deleteTask = (id) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  return (
    <div className="App">
      {/* Header */}
      <div className="header">
        <h1>Task Tracker</h1>
        <div className="stats">
          <div>
            {tasks.length}
            <span>Total Tasks</span>
          </div>
          <div>
            {tasks.filter((t) => t.completed).length}
            <span>Completed</span>
          </div>
          <div>
            {tasks.filter((t) => !t.completed).length}
            <span>Remaining</span>
          </div>
        </div>
      </div>

      {/* Input */}
      <div className="task-input">
        <input
          type="text"
          placeholder="Add a new task..."
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && addTask()}
        />
        <button onClick={addTask}>Add Task</button>
      </div>

      {/* Task List */}
      <div className="task-list">
        {tasks.map((task) => (
          <div
            key={task.id}
            className={`task-item ${task.completed ? "completed" : ""}`}
          >
            <span className="task-text">{task.text}</span>
            <div className="task-buttons">
              <button
                onClick={() => toggleTask(task.id)}
                className={task.completed ? "undo-btn" : "toggle-btn"}
              >
                {task.completed ? "Undo" : "Complete"}
              </button>
              <button onClick={() => deleteTask(task.id)} className="delete-btn">
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
