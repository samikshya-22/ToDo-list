import React from "react";

function TodoItem({ task, toggleTask, deleteTask }) {
  return (
    <li
      className={`list-group-item d-flex justify-content-between align-items-center ${
        task.completed ? "list-group-item-success" : "bg-light"
      }`}
    >
      <div>
        <span
          onClick={() => toggleTask(task.id)}
          style={{
            cursor: "pointer",
            textDecoration: task.completed ? "line-through" : "none",
            fontWeight: "500",
          }}
        >
          {task.text}
        </span>
        {task.time && (
          <span className="ms-2 text-muted" style={{ fontSize: "0.9rem" }}>
            ⏰ {task.time}
          </span>
        )}
      </div>
      <button
        className="btn btn-outline-danger btn-sm"
        onClick={() => deleteTask(task.id)}
      >
        Delete
      </button>
    </li>
  );
}

export default TodoItem;
