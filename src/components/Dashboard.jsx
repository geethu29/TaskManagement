import React, { useState, useEffect, useRef } from "react";

export default function IntelligentTaskManager() {
  const [tasks, setTasks] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("itm_tasks_v1")) || [];
    } catch {
      return [];
    }
  });

  const [form, setForm] = useState({
    id: null,
    title: "",
    description: "",
    category: "Work",
    deadline: "",
    status: "Todo",
    importance: 3,
    reminderMins: 30,
  });

  const [filter, setFilter] = useState("All");
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState("suggested");
  const reminderTimers = useRef({});

  const containerStyle = {
    maxWidth: "1200px",
    margin: "0 auto",
    padding: "20px",
    fontFamily: "Arial, sans-serif",
  };

  const headerStyle = { marginBottom: "20px" };
  const formStyle = {
    backgroundColor: "#fff",
    padding: "20px",
    borderRadius: "10px",
    boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
    marginBottom: "20px",
  };
  const inputStyle = {
    padding: "10px",
    borderRadius: "6px",
    border: "1px solid #ccc",
    width: "100%",
    boxSizing: "border-box",
  };
  const buttonPrimary = {
    padding: "10px 20px",
    backgroundColor: "#4f46e5",
    color: "white",
    borderRadius: "6px",
    border: "none",
    cursor: "pointer",
  };
  const buttonSecondary = {
    padding: "10px 20px",
    backgroundColor: "#e5e7eb",
    color: "#000",
    borderRadius: "6px",
    border: "none",
    cursor: "pointer",
  };
  const taskGridStyle = {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
    gap: "20px",
  };
  const taskCardStyle = {
    backgroundColor: "#fff",
    padding: "15px",
    borderRadius: "10px",
    boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
    display: "flex",
    flexDirection: "column",
    gap: "10px",
  };
  const filterSectionStyle = {
    display: "flex",
    flexWrap: "wrap",
    alignItems: "center",
    gap: "10px",
    marginBottom: "20px",
  };
  const smallText = { fontSize: "0.85rem", color: "#555" };
  const flexRowGap = { display: "flex", gap: "10px", flexWrap: "wrap" };

  // --- all functions remain unchanged ---
  function computePriority(task) {
    const now = Date.now();
    let urgency = 0;
    if (task.deadline) {
      const diffMs = new Date(task.deadline).getTime() - now;
      const diffHours = diffMs / (1000 * 60 * 60);
      if (diffHours <= 0) urgency = 100;
      else urgency = Math.max(0, 24 - diffHours);
    }
    const importance = Number(task.importance || 3);
    const statusFactor = task.status === "Done" ? 0.1 : 1;
    return Math.round((urgency * 2 + importance * 10) * statusFactor * 10) / 10;
  }

  const tasksWithScore = tasks.map((t) => ({
    ...t,
    priority: computePriority(t),
  }));

  const visibleTasks = tasksWithScore
    .filter((t) => (filter === "All" ? true : t.category === filter))
    .filter((t) => t.title.toLowerCase().includes(search.toLowerCase()))
    .sort((a, b) => {
      if (sortBy === "suggested") return b.priority - a.priority;
      if (sortBy === "deadline") {
        if (!a.deadline) return 1;
        if (!b.deadline) return -1;
        return new Date(a.deadline) - new Date(b.deadline);
      }
      if (sortBy === "importance") return b.importance - a.importance;
      return 0;
    });

  useEffect(() => {
    localStorage.setItem("itm_tasks_v1", JSON.stringify(tasks));
  }, [tasks]);

  function resetForm() {
    setForm({
      id: null,
      title: "",
      description: "",
      category: "Work",
      deadline: "",
      status: "Todo",
      importance: 3,
      reminderMins: 30,
    });
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (!form.title.trim()) return alert("Please add a task title.");

    if (form.id) {
      setTasks((s) => s.map((t) => (t.id === form.id ? { ...t, ...form } : t)));
    } else {
      const newTask = {
        ...form,
        id: Date.now().toString(),
        createdAt: new Date().toISOString(),
      };
      setTasks((s) => [newTask, ...s]);
    }
    resetForm();
  }

  function editTask(task) {
    setForm({ ...task });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function deleteTask(id) {
    if (!window.confirm("Delete this task?")) return;
    setTasks((s) => s.filter((t) => t.id !== id));
  }

  function toggleStatus(id) {
    setTasks((s) =>
      s.map((t) =>
        t.id === id
          ? {
              ...t,
              status:
                t.status === "Done"
                  ? "Todo"
                  : t.status === "Todo"
                  ? "In Progress"
                  : "Done",
            }
          : t
      )
    );
  }

  function smartSuggest() {
    if (!form.deadline) return;
    const diffHours =
      (new Date(form.deadline).getTime() - Date.now()) / (1000 * 60 * 60);
    let suggested = 3;
    if (diffHours <= 24) suggested = 5;
    else if (diffHours <= 72) suggested = 4;
    setForm((f) => ({ ...f, importance: suggested }));
  }

  return (
    <div style={containerStyle}>
      <header style={headerStyle}>
        <h1 style={{ fontSize: "1.5rem", fontWeight: "bold" }}>
          Intelligent Task Manager
        </h1>
        <p style={smallText}>
          CRUD + intelligent prioritization, reminders & categories.
        </p>
      </header>

      <form onSubmit={handleSubmit} style={formStyle}>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
            gap: "10px",
          }}
        >
          <input
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
            placeholder="Task title"
            style={inputStyle}
          />
          <select
            value={form.category}
            onChange={(e) => setForm({ ...form, category: e.target.value })}
            style={inputStyle}
          >
            <option>Work</option>
            <option>Personal</option>
            <option>Study</option>
          </select>
          <input
            type="datetime-local"
            value={form.deadline}
            onChange={(e) => setForm({ ...form, deadline: e.target.value })}
            style={inputStyle}
          />
          <select
            value={form.status}
            onChange={(e) => setForm({ ...form, status: e.target.value })}
            style={inputStyle}
          >
            <option>Todo</option>
            <option>In Progress</option>
            <option>Done</option>
          </select>
          <input
            type="number"
            min={1}
            max={5}
            value={form.importance}
            onChange={(e) =>
              setForm({ ...form, importance: Number(e.target.value) })
            }
            style={inputStyle}
          />
          <input
            type="number"
            min={0}
            value={form.reminderMins}
            onChange={(e) =>
              setForm({ ...form, reminderMins: Number(e.target.value) })
            }
            style={inputStyle}
          />
          <textarea
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
            placeholder="Description (optional)"
            style={{ ...inputStyle, gridColumn: "span 2" }}
          />
        </div>

        <div style={flexRowGap}>
          <button type="submit" style={buttonPrimary}>
            {form.id ? "Update" : "Add Task"}
          </button>
          <button type="button" onClick={resetForm} style={buttonSecondary}>
            Reset
          </button>
          <button
            type="button"
            onClick={smartSuggest}
            style={{ ...buttonSecondary, backgroundColor: "#d1fae5" }}
          >
            Smart Suggest
          </button>
        </div>
      </form>

      <section style={filterSectionStyle}>
        <div style={flexRowGap}>
          <label style={smallText}>Filter:</label>
          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            style={inputStyle}
          >
            <option>All</option>
            <option>Work</option>
            <option>Personal</option>
            <option>Study</option>
          </select>
        </div>

        <div style={flexRowGap}>
          <label style={smallText}>Sort:</label>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            style={inputStyle}
          >
            <option value="suggested">Suggested Priority</option>
            <option value="deadline">Deadline</option>
            <option value="importance">Importance</option>
          </select>
        </div>

        <input
          placeholder="Search title..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{ ...inputStyle, flex: 1 }}
        />
      </section>

      <section style={taskGridStyle}>
        {visibleTasks.map((t) => (
          <article key={t.id} style={taskCardStyle}>
            <div style={{ display: "flex", justifyContent: "space-between" }}>
              <div>
                <h3 style={{ fontWeight: "bold" }}>{t.title}</h3>
                <p style={smallText}>
                  {t.category} • {t.status}
                </p>
              </div>
              <div
                style={{
                  textAlign: "right",
                  fontSize: "0.75rem",
                  color: "#555",
                }}
              >
                <div>Priority: {t.priority}</div>
                <div>Importance: {t.importance}</div>
              </div>
            </div>

            {t.description && (
              <p style={{ fontSize: "0.9rem" }}>{t.description}</p>
            )}

            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                gap: "10px",
                fontSize: "0.8rem",
                color: "#555",
              }}
            >
              <div>
                Deadline:{" "}
                {t.deadline ? new Date(t.deadline).toLocaleString() : "—"}
              </div>
              <div>Reminder: {t.reminderMins} mins before</div>
            </div>

            <div
              style={{
                display: "flex",
                gap: "10px",
                marginTop: "10px",
                flexWrap: "wrap",
              }}
            >
              <button onClick={() => editTask(t)} style={buttonSecondary}>
                Edit
              </button>
              <button onClick={() => deleteTask(t.id)} style={buttonSecondary}>
                Delete
              </button>
              <button
                onClick={() => toggleStatus(t.id)}
                style={buttonSecondary}
              >
                Toggle Status
              </button>
              <button
                onClick={() => notifyTaskReminder(t)}
                style={buttonSecondary}
              >
                Test Reminder
              </button>
            </div>
          </article>
        ))}

        {visibleTasks.length === 0 && (
          <div style={{ ...taskCardStyle, textAlign: "center", color: "#888" }}>
            No tasks — try adding one.
          </div>
        )}
      </section>
    </div>
  );
}
