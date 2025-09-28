import React from "react";

export default function TaskItem({ task, onToggle, onDelete }) {
  return (
    <li className={`task-item ${task.completed ? "completed" : ""}`}>
      <span
        className="task-text"
        onClick={() => onToggle(task.id)}
        style={{ cursor: "pointer" }}
      >
        {task.text}
      </span>
      <button className="delete-btn" onClick={() => onDelete(task.id)}>
        Delete
      </button>
    </li>
  );
}
