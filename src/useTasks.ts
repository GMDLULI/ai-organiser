import { useEffect, useState } from "react";
import type { Extraction, Task } from "./types";

const KEY = "ai-organiser-tasks";

function load(): Task[] {
  try {
    const saved: unknown = JSON.parse(localStorage.getItem(KEY) ?? "[]");
    return Array.isArray(saved) ? (saved as Task[]) : [];
  } catch {
    return [];
  }
}

export function useTasks() {
  const [tasks, setTasks] = useState<Task[]>(load);

  useEffect(() => {
    localStorage.setItem(KEY, JSON.stringify(tasks));
  }, [tasks]);

  function addTasks(items: Extraction["actionItems"]) {
    const noteId = crypto.randomUUID();
    setTasks((current) => {
      const fresh = items.filter(
        (item) => !current.some((t) => t.task.toLowerCase() === item.task.toLowerCase() && t.dueDate === item.dueDate),
      );
      return [...current, ...fresh.map((item) => ({ ...item, id: crypto.randomUUID(), noteId, done: false }))];
    });
  }

  const toggle = (id: string) =>
    setTasks((current) => current.map((t) => (t.id === id ? { ...t, done: !t.done } : t)));

  const remove = (id: string) => setTasks((current) => current.filter((t) => t.id !== id));

  return { tasks, addTasks, toggle, remove };
}