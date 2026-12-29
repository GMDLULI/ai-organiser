import { useState } from "react";
import type { Task } from "../../../shared/schemas";
import { todayDate } from "../api";
import TaskList from "../components/TaskList";

const pad = (n: number) => String(n).padStart(2, "0");

export default function Calendar() {
  const today = todayDate();
  const [selected, setSelected] = useState(today);
  const [month, setMonth] = useState(() => new Date(new Date().getFullYear(), new Date().getMonth(), 1));
  const [tasks, setTasks] = useState<Task[]>([]);

  const year = month.getFullYear();
  const index = month.getMonth();
  const blanks = (month.getDay() + 6) % 7; // weeks start on Monday
  const days = new Date(year, index + 1, 0).getDate();
  const move = (step: number) => setMonth(new Date(year, index + step, 1));

  return (
    <section>
      <div className="month">
        <button onClick={() => move(-1)} aria-label="Previous month">‹</button>
        <h2>{month.toLocaleDateString("en-ZA", { month: "long", year: "numeric" })}</h2>
        <button onClick={() => move(1)} aria-label="Next month">›</button>
      </div>

      <div className="calendar">
        {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((d) => (
          <span key={d}>{d}</span>
        ))}
        {Array.from({ length: blanks }, (_, i) => (
          <span key={`blank-${i}`} />
        ))}
        {Array.from({ length: days }, (_, i) => {
          const date = `${year}-${pad(index + 1)}-${pad(i + 1)}`;
          const count = tasks.filter((t) => !t.done && t.dueDate === date).length;
          return (
            <button
              key={date}
              className={date === today ? "today" : undefined}
              aria-pressed={date === selected}
              aria-label={`${date}, ${count} open tasks`}
              onClick={() => setSelected(date)}
            >
              {i + 1}
              {count > 0 && <small>{count}</small>}
            </button>
          );
        })}
      </div>

      <h2>Due {selected}</h2>
      <TaskList view="all" date={selected} onLoad={setTasks} />
    </section>
  );
}
