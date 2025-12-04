import React from "react";
import TaskCard from "./TaskCard";

export default function TaskList({ tasks, onToggleStatus, onDelete, onEdit }) {
  return (
    <div className="task-list">
      {tasks.length === 0 ? (
        <p>No tasks available</p>
      ) : (
        tasks.map((task) => (
          <TaskCard
            key={task.pk}
            task={task}
            onToggleStatus={onToggleStatus}
            onDelete={onDelete}
            onEdit={onEdit}
          />
        ))
      )}
    </div>
  );
}
