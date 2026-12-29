import { useState } from "react";
import type { Task } from "../../../shared/schemas";
import { todayDate } from "../api";
import styled from "styled-components";
import { Button, Title } from "./style/styles";
import TaskList from "../components/TaskList";

const Month = styled.div` display: flex; align-items: center; justify-content: space-between; margin-bottom: .75rem; h2 { margin: 0; } `;
const Grid = styled.div` display: grid; grid-template-columns: repeat(7, 1fr); gap: .3rem; margin-bottom: 1.5rem; span { text-align: center; color: var(--muted); font-size: .8rem; } `;
const Day = styled(Button)<{ $today: boolean }>`
  min-height: 3.2rem; padding: .4rem 0; display: flex; flex-direction: column; align-items: center;
  ${(p) => p.$today && "border: 2px solid var(--accent);"}
`;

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
      <Month>
        <Button onClick={() => move(-1)} aria-label="Previous month">‹</Button>
        <h2>{month.toLocaleDateString("en-ZA", { month: "long", year: "numeric" })}</h2>
        <Button onClick={() => move(1)} aria-label="Next month">›</Button>
      </Month>

      <Grid>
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
            <Day
              key={date}
              $today={date === today}
              $primary={date === selected}
              aria-pressed={date === selected}
              aria-label={`${date}, ${count} open tasks`}
              onClick={() => setSelected(date)}
            >
              {i + 1}
              {count > 0 && <small>{count}</small>}
            </Day>
          );
        })}
      </Grid>

      <Title>Due {selected}</Title>
      <TaskList view="all" date={selected} onLoad={setTasks} />
    </section>
  );
}
