import { useCallback, useEffect, useState } from "react";
import { useUser } from "../user";
import type { Task } from "../../../shared/schemas";
import { getTasks, setDone, todayDate } from "../api";
import { Muted, Bar, Stats, Stat, Focus, Heading, Row, Avatar, COLOURS } from "./style/todayStyle";




export default function Today() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [error, setError] = useState("");
  const { name } = useUser();

  const load = useCallback(() => getTasks("all").then(setTasks).catch((e: Error) => setError(e.message)), []);
  useEffect(() => {
    void load();
  }, [load]);

  const today = todayDate();
  const next = new Date();
  next.setDate(next.getDate() + 1);
  const tomorrow = next.toLocaleDateString("en-CA");

  const open = tasks.filter((t) => !t.done);
  const overdue = open.filter((t) => t.dueDate && t.dueDate < today);
  const dueToday = open.filter((t) => t.dueDate === today);
  const done = tasks.filter((t) => t.done && t.doneAt === today).length;
  const remaining = overdue.length + dueToday.length;
  const focus = overdue[0] ?? dueToday[0];
  const hour = new Date().getHours();
  const greeting = hour < 12 ? "Morning" : hour < 18 ? "Afternoon" : "Evening";

  const groups = [
    { title: "Overdue", colour: "#ff8a6b", list: overdue },
    { title: "Due today", colour: "#d99a17", list: dueToday },
    { title: "Tomorrow", colour: "inherit", list: open.filter((t) => t.dueDate === tomorrow) },
    { title: "Later", colour: "inherit", list: open.filter((t) => t.dueDate && t.dueDate > tomorrow) },
    { title: "No due date", colour: "inherit", list: open.filter((t) => !t.dueDate) },
  ];

  return (
    <section>
      <h1>{greeting} {name}</h1>
      <Muted>
        {new Date().toLocaleDateString("en-ZA", { weekday: "long", day: "numeric", month: "long" })} · {done} done today · {remaining} remaining
      </Muted>
      <Bar aria-label="Today's progress" value={done} max={done + remaining || 1} />

      <Stats>
        <Stat $colour="#ff8a6b"><strong>{overdue.length}</strong>Overdue</Stat>
        <Stat $colour="#d99a17"><strong>{dueToday.length}</strong>Due today</Stat>
        <Stat $colour="#2bb592"><strong>{done}</strong>Done today</Stat>
      </Stats>

      {error && <p role="alert">{error}</p>}
      {focus && (
        <Focus>
          <small>FOCUS NOW</small>
          <h3>{focus.task}</h3>
          <small>{focus.dueDate === today ? "Due today" : `Overdue since ${focus.dueDate}`} · {focus.owner ?? "No owner"}</small>
        </Focus>
      )}
      {open.length === 0 && <p>No open tasks.</p>}

      {groups.filter((g) => g.list.length > 0).map((g) => (
        <div key={g.title}>
          <Heading $colour={g.colour}>{g.title}</Heading>
          {g.list.map((t) => (
            <Row key={t.id} $edge={COLOURS[t.priority]} $late={g.title === "Overdue"}>
              <input
                type="checkbox"
                aria-label={`Mark ${t.task} as done`}
                checked={false}
                onChange={() => setDone(t.id, true).then(load).catch((e: Error) => setError(e.message))}
              />
              <Avatar aria-hidden>{t.owner?.[0]?.toUpperCase() ?? "?"}</Avatar>
              <div>
                <strong>{t.task}</strong>
                <small>{t.owner ?? "No owner"} · {t.dueDate ?? "No due date"} · {t.priority}</small>
              </div>
              <details>
                <summary>{t.verified ? "✓ Proof" : "⚠ Check"}</summary>
                “{t.sourceQuote}”
              </details>
            </Row>
          ))}
        </div>
      ))}
    </section>
  );
}