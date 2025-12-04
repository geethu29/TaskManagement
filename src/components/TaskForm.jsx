import React, { useState, useEffect } from "react";

export default function TaskForm({ saveTask, editTask }) {
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("Work");
  const [deadline, setDeadline] = useState("");
  const [workload] = useState(5);

  useEffect(() => {
    if (editTask) {
      setTitle(editTask.title);
      setCategory(editTask.category);
      setDeadline(editTask.due_date?.split("T")[0]);
    }
  }, [editTask]);

  const handleSubmit = (e) => {
    e.preventDefault();

    const payload = {
      title,
      category,
      due_date: deadline,
      status: editTask ? editTask.status : "Pending",
      workload,
      description: "N/A",
    };

    saveTask(payload);

    setTitle("");
    setCategory("Work");
    setDeadline("");
  };

  return (
    <form className="task-form" onSubmit={handleSubmit}>
      <h2>{editTask ? "Update Task" : "Add Task"}</h2>

      <input
        type="text"
        placeholder="Task title..."
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        required
      />

      <select value={category} onChange={(e) => setCategory(e.target.value)}>
        <option>Work</option>
        <option>Personal</option>
        <option>Study</option>
      </select>

      <input
        type="date"
        value={deadline}
        onChange={(e) => setDeadline(e.target.value)}
        required
      />

      <button type="submit">{editTask ? "Update Task" : "Add Task"}</button>
    </form>
  );
}
