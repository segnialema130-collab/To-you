import React, { useState } from "react";
import {
  BiCheckDouble,
  BiEdit,
  BiTrash,
  BiCheckCircle,
  BiReset,
  BiRefresh,
} from "react-icons/bi";
import "./ToDoList.css";

function ToDoList() {
  const [todos, setTodos] = useState([]);
  const [inputValue, setInputValue] = useState("");
  const [editIndex, setEditIndex] = useState(-1);

  const addTodo = () => {
    if (inputValue.trim() !== "") {
      if (editIndex !== -1) {
        // Edit gochuu
        const updatedTodos = [...todos];
        updatedTodos[editIndex] = {
          ...updatedTodos[editIndex],
          task: inputValue,
        };
        setTodos(updatedTodos);
        setInputValue("");
        setEditIndex(-1);
      } else {
        // Haaraa galchuun
        setTodos([...todos, { task: inputValue, completed: false }]);
        setInputValue("");
      }
    }
  };

  const startEdit = (index) => {
    setInputValue(todos[index].task);
    setEditIndex(index);
  };

  const cancelEdit = () => {
    setInputValue("");
    setEditIndex(-1);
  };

  const removeTodo = (index) => {
    const updatedTodos = todos.filter((_, i) => i !== index);
    setTodos(updatedTodos);
  };

  const toggleCompleted = (index) => {
    const updatedTodos = [...todos];
    updatedTodos[index] = {
      ...updatedTodos[index],
      completed: !updatedTodos[index].completed,
    };
    setTodos(updatedTodos); // State update gochuun dirqama
  };

  return (
    <div className="todo-container">
      <h1>To-Do List</h1>
      <div className="input-section">
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder="Enter new task"
          className="input-field"
        />
        {editIndex !== -1 ? (
          <>
            <button onClick={addTodo} className="update-btn">
              <BiCheckDouble />
            </button>
            <button onClick={cancelEdit} className="cancel-btn">
              <BiRefresh />
            </button>
          </>
        ) : (
          <button onClick={addTodo} className="add-btn">
            Add
          </button>
        )}
      </div>

      <ul className="todo-list">
        {todos.map((todo, index) => (
          <li key={index} className={todo.completed ? "completed" : ""}>
            <span
              style={{
                textDecoration: todo.completed ? "line-through" : "none",
              }}
            >
              {todo.task}
            </span>
            <div className="btn-group">
              <button onClick={() => startEdit(index)} className="btn-edit">
                <BiEdit />
              </button>
              <button onClick={() => removeTodo(index)} className="btn-remove">
                <BiTrash />
              </button>
              <button
                className="btn-done"
                onClick={() => toggleCompleted(index)}
              >
                {todo.completed ? <BiReset /> : <BiCheckCircle />}
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default ToDoList;
