import { useCallback, useEffect, useState } from "react";
import type { Task } from "../../../shared/schemas";
import { Button, Card, List, Muted } from "../pages/style/styles";
import { getTasks, removeTask, setDone, todayDate } from "../api";

type Props = {
  view: "all" | "today";
  date?: string; // show only tasks due on this date
  onLoad?: (tasks: Task[]) => void;
};

export default function TaskList({ view, date, onLoad }: Props) {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [error, setError] = useState("");

  const load = useCallback(
    () =>
      getTasks(view)
        .then((loaded) => {
          setTasks(loaded);
          onLoad?.(loaded);
        })
        .catch((e: Error) => setError(e.message)),
    [view, onLoad],
  );

  useEffect(() => {
    void load();
  }, [load]);

  const change = (action: Promise<unknown>) => action.then(load).catch((e: Error) => setError(e.message));

  const shown = date ? tasks.filter((t) => t.dueDate === date) : tasks;

  return (
    <>
      {error && <p role="alert">{error}</p>}
      {shown.length === 0 && <p>Nothing here.</p>}
      <List>
        {shown.map((t) => (
          <Card key={t.id}>
            <label>
              <input type="checkbox" checked={t.done} onChange={() => change(setDone(t.id, !t.done))} />{" "}
              {t.done ? <s>{t.task}</s> : <strong>{t.task}</strong>}
            </label>
            <Muted>
              {t.owner ?? "No owner"} · {t.dueDate ?? "No due date"} · {t.priority}
              {!t.done && t.dueDate && t.dueDate < todayDate() && " · Overdue"}
            </Muted>
            <Muted>
              “{t.sourceQuote}” {t.verified ? "✓ found in your note" : "⚠ not found in your note"}
            </Muted>
            <Button onClick={() => change(removeTask(t.id))}>Delete</Button>
          </Card>
        ))}
      </List>
    </>
  );
}
