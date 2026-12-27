import { useState } from "react";
import type { Task } from "./types";

type View = "today" | "open" | "done";

const rank = { high: 0, medium: 1, low: 2 };

function byUrgency(today: string) {
  const late = (t: Task) => (t.dueDate && t.dueDate <= today ? 0 : 1);
  return (a: Task, b: Task) =>
    late(a) - late(b) ||
    rank[a.priority] - rank[b.priority] ||
    (a.dueDate ?? "9999").localeCompare(b.dueDate ?? "9999");
}

type Props = { tasks: Task[]; onToggle: (id: string) => void; onRemove: (id: string) => void };

export default function TaskList({ tasks, onToggle, onRemove }: Props) {
  const [view, setView] = useState<View>("today");
  const today = new Date().toLocaleDateString("en-CA");
  const open = tasks.filter((t) => !t.done).sort(byUrgency(today));

  const shown = {
    today: open.filter((t) => t.priority === "high" || (t.dueDate && t.dueDate <= today)).slice(0, 5),
    open,
    done: tasks.filter((t) => t.done),
  }[view];

  return (
    <section>
      <h2>Your tasks</h2>
      {(["today", "open", "done"] as const).map((v) => (
        <button key={v} aria-pressed={view === v} onClick={() => setView(v)}>
          {v === "today" ? "Today" : v === "open" ? "All open" : "Done"}
        </button>
      ))}

      {shown.length === 0 && <p>Nothing here.</p>}
      <ul>
        {shown.map((t) => (
          <li key={t.id}>
            <label>
              <input type="checkbox" checked={t.done} onChange={() => onToggle(t.id)} /> {t.task}
            </label>
            <div>
              {t.owner ?? "No owner"} · {t.dueDate ?? "No due date"} · {t.priority}
              {!t.done && t.dueDate && t.dueDate < today && " · Overdue"}
            </div>
            <blockquote>“{t.sourceQuote}”</blockquote>
            <button onClick={() => onRemove(t.id)}>Delete</button>
          </li>
        ))}
      </ul>
    </section>
  );
}