import React, { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [task, setTask] = useState("");
  const [date, setDate] = useState("");
  const [todos, setTodos] = useState([]);

  // Load from localStorage
  useEffect(() => {
    const savedTodos = JSON.parse(localStorage.getItem("todos"));
    if (savedTodos) {
      setTodos(savedTodos);
    }
  }, []);

  // Save to localStorage
  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  // Add Task
  const handleAdd = () => {
    if (task.trim() === "" || date === "") return;

    const newTodo = {
      id: Date.now(),
      task,
      date,
    };

    setTodos([...todos, newTodo]);
    setTask("");
    setDate("");
  };

  // Delete Task
  const handleDelete = (id) => {
    const updated = todos.filter((todo) => todo.id !== id);
    setTodos(updated);
  };

  return (
    <div className="container">
      <h1>TODO List</h1>

      <div className="input-section">
        <input
          type="text"
          placeholder="Add ToDo here"
          value={task}
          onChange={(e) => setTask(e.target.value)}
        />

        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
        />

        <button onClick={handleAdd}>Add</button>
      </div>

      <div className="list">
        {todos.map((todo) => (
          <div key={todo.id} className="item">
            <span>{todo.task}</span>
            <span>{todo.date}</span>
            <button
              className="delete"
              onClick={() => handleDelete(todo.id)}
            >
              Delete
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;