import React from "react";

export default function TaskCard({ task, onToggleStatus, onEdit, onDelete }) {
  return (
    <div className="task-card">
      <div className="card-top">
        <span className="badge">{task.category}</span>

        <span className={`status ${task.status === "Completed" ? "done" : ""}`}>
          {task.status}
        </span>
      </div>

      <h4 className="task-title">{task.title}</h4>

      <div className="card-bottom">
        <div className="deadline">Due: {task.due_date?.split("T")[0]}</div>

        <div className="actions">
          <button onClick={() => onToggleStatus(task)}>
            {task.status === "Completed" ? "Undo" : "Complete"}
          </button>

          <button onClick={() => onEdit(task)} className="edit-btn">
            Edit
          </button>

          <button onClick={() => onDelete(task.pk)} className="delete-btn">
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}
