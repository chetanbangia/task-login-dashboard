"use client";
import { useEffect, useState } from "react";

export default function Tasks() {
  const [tasks, setTasks] = useState([]);
  const [form, setForm] = useState({
    title: "",
    assignedTo: "",
    status: "todo",
    dueDate: ""
  });

  const fetchTasks = async () => {
    const res = await fetch("/api/tasks");
    const data = await res.json();
    setTasks(data);
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const createTask = async () => {
    await fetch("/api/tasks", {
      method: "POST",
      body: JSON.stringify(form)
    });

    fetchTasks();
  };

  const updateStatus = async (id, status) => {
    await fetch(`/api/tasks/${id}`, {
      method: "PATCH",
      body: JSON.stringify({ status })
    });

    fetchTasks();
  };

  return (
    <div className="p-6 bg-black min-h-screen text-white">
      <h1 className="text-2xl mb-4">Tasks</h1>

      {/* CREATE TASK */}
      <div className="mb-6 bg-gray-900 p-4 rounded">
        <input
          className="p-2 mr-2 bg-black border"
          placeholder="Title"
          onChange={(e) => setForm({ ...form, title: e.target.value })}
        />

        <input
          className="p-2 mr-2 bg-black border"
          placeholder="Assign To"
          onChange={(e) => setForm({ ...form, assignedTo: e.target.value })}
        />

        <input
          type="date"
          className="p-2 mr-2 bg-black border"
          onChange={(e) => setForm({ ...form, dueDate: e.target.value })}
        />

        <button
          onClick={createTask}
          className="bg-blue-600 px-4 py-2 rounded"
        >
          Add Task
        </button>
      </div>

      {/* TASK LIST */}
      <div>
        {tasks.map((t) => (
          <div
            key={t._id}
            className="bg-gray-800 p-4 mb-2 rounded flex justify-between"
          >
            <div>
              <h3>{t.title}</h3>
              <p className="text-sm">
                {t.assignedTo} | {t.status}
              </p>
            </div>

            <select
              value={t.status}
              onChange={(e) => updateStatus(t._id, e.target.value)}
              className="bg-black border p-1"
            >
              <option value="todo">Todo</option>
              <option value="in-progress">In Progress</option>
              <option value="done">Done</option>
            </select>
          </div>
        ))}
      </div>
    </div>
  );
}