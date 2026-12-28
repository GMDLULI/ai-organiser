import { useCallback, useEffect, useState } from "react";
import type { Task } from "../../../shared/schemas";
import { getTasks, removeTask, setDone, todayDate } from "../api";

export default function TaskList({ view }: { view: "all" | "today" }) {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [error, setError] = useState("");

  const load = useCallback(
    () => getTasks(view).then(setTasks).catch((e: Error) => setError(e.message)),
    [view],
  );

  useEffect(() => {
    void load();
  }, [load]);

  const change = (action: Promise<unknown>) => action.then(load).catch((e: Error) => setError(e.message));

  return (
    <>
      {error && <p role="alert">{error}</p>}
      {tasks.length === 0 && <p>Nothing here.</p>}
      <ul>
        {tasks.map((t) => (
          <li key={t.id}>
            <label>
              <input type="checkbox" checked={t.done} onChange={() => change(setDone(t.id, !t.done))} />{" "}
              {t.done ? <s>{t.task}</s> : <strong>{t.task}</strong>}
            </label>
            <div>
              {t.owner ?? "No owner"} · {t.dueDate ?? "No due date"} · {t.priority}
              {!t.done && t.dueDate && t.dueDate < todayDate() && " · Overdue"}
            </div>
            <blockquote>
              “{t.sourceQuote}” {t.verified ? "✓ found in your note" : "⚠ not found in your note"}
            </blockquote>
            <button onClick={() => change(removeTask(t.id))}>Delete</button>
          </li>
        ))}
      </ul>
    </>
  );
}
