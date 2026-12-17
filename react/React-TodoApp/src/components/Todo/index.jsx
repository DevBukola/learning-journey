import React, { useState, useEffect } from "react";
import "./index.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faEdit, faTrash, faCheck } from "@fortawesome/free-solid-svg-icons";

function TodoApp() {
  const [task, setTask] = useState("");
  const [todoTasks, setTodoTasks] = useState([]);
  const [doneTasks, setDoneTasks] = useState([]);
  const [editingIndex, setEditingIndex] = useState(null);

  useEffect(() => {
    const savedTodos = JSON.parse(localStorage.getItem("todoTasks")) || [];
    const savedDones = JSON.parse(localStorage.getItem("doneTasks")) || [];
    setTodoTasks(savedTodos);
    setDoneTasks(savedDones);
  }, []);

  useEffect(() => {
    localStorage.setItem("todoTasks", JSON.stringify(todoTasks));
  }, [todoTasks]);

  useEffect(() => {
    localStorage.setItem("doneTasks", JSON.stringify(doneTasks));
  }, [doneTasks]);

  function handleAddTask(e) {
    e.preventDefault();
    if (task.trim() === "") return;

    if (editingIndex !== null) {
      const updated = [...todoTasks];
      updated[editingIndex] = task;
      setTodoTasks(updated);
      setEditingIndex(null);
    } else {
      setTodoTasks([...todoTasks, task]);
    }

    setTask("");
  }

  function handleEdit(index) {
    setTask(todoTasks[index]);
    setEditingIndex(index);
  }

  function handleDelete(index) {
    const updated = [...todoTasks];
    updated.splice(index, 1);
    setTodoTasks(updated);
    if (editingIndex === index) {
      setEditingIndex(null);
      setTask("");
    }
  }

  function handleComplete(index) {
    const completedTask = todoTasks[index];
    setDoneTasks([...doneTasks, completedTask]);
    handleDelete(index);
  }

  function handleDeleteDone(index) {
    const updated = [...doneTasks];
    updated.splice(index, 1);
    setDoneTasks(updated);
  }

  return (
    <div className="todo-wrapper">
      <form className="todo" onSubmit={handleAddTask}>
        <h1>Todo App</h1>

        <div className="input-wrapper">
          <input
            className="input-box"
            type="text"
            placeholder="Add a task"
            value={task}
            onChange={(e) => setTask(e.target.value)}
          />
          <button className="add-btn" type="submit">
            {editingIndex !== null ? "Update task" : "Add task"}
          </button>
        </div>

        <div className="todo-tasks">
          <h2>
            Tasks to do - <span>{todoTasks.length}</span>
          </h2>
          <ul>
            {todoTasks.map((t, i) => (
              <li className="list-wrapper" key={i}>
                {t}
                <div className="cta-icons">
                  <button type="button" onClick={() => handleEdit(i)}>
                    <FontAwesomeIcon className="edit-btn" icon={faEdit} />
                  </button>
                  <button type="button" onClick={() => handleDelete(i)}>
                    <FontAwesomeIcon className="delete-btn" icon={faTrash} />
                  </button>
                  <button type="button" onClick={() => handleComplete(i)}>
                    <FontAwesomeIcon className="complete-btn" icon={faCheck} />
                  </button>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div className="done-tasks">
          <h2>
            Done tasks - <span>{doneTasks.length}</span>
          </h2>
          <ul className="done-tasks_lists">
            {doneTasks.map((t, i) => (
              <li key={i} className="done-task_list">
                {t}
                <div>
                  <button type="button" onClick={() => handleDeleteDone(i)}>
                    <FontAwesomeIcon className="delete-btn" icon={faTrash} />
                  </button>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </form>
    </div>
  );
}

export default TodoApp;
