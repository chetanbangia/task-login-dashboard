"use client";
import { useEffect, useState } from "react";

export default function Dashboard() {
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    fetch("/api/tasks")
      .then(res => res.json())
      .then(setTasks);
  }, []);

  const total = tasks.length;
  const completed = tasks.filter(t => t.status === "done").length;
  const overdue = tasks.filter(t => new Date(t.dueDate) < new Date()).length;

  return (
    <div className="p-6 text-white bg-black min-h-screen">
      <h1 className="text-2xl mb-4">Dashboard</h1>

      <div className="grid grid-cols-3 gap-4">
        <div className="bg-gray-800 p-4 rounded">Total: {total}</div>
        <div className="bg-green-700 p-4 rounded">Done: {completed}</div>
        <div className="bg-red-700 p-4 rounded">Overdue: {overdue}</div>
      </div>
    </div>
  );
}