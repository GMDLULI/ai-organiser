import type { Task } from "../../../shared/schemas.js";

const rank = { high: 0, medium: 1, low: 2 };

export function byUrgency(today: string) {
  const due = (t: Task) => (t.dueDate && t.dueDate <= today ? 0 : 1);
  return (a: Task, b: Task) =>
    due(a) - due(b) ||
    rank[a.priority] - rank[b.priority] ||
    (a.dueDate ?? "9999").localeCompare(b.dueDate ?? "9999");
}

export function forToday(tasks: Task[], today: string) {
  return tasks
    .filter((t) => !t.done && (t.priority === "high" || (t.dueDate !== null && t.dueDate <= today)))
    .sort(byUrgency(today))
    .slice(0, 5);
}
