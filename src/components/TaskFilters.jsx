import React from "react";

export default function TaskFilters({ setFilter }) {
  return (
    <div className="filters">
      <button onClick={() => setFilter("All")}>All</button>
      <button onClick={() => setFilter("Work")}>Work</button>
      <button onClick={() => setFilter("Personal")}>Personal</button>
      <button onClick={() => setFilter("Study")}>Study</button>
    </div>
  );
}
