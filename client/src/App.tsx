import { useState } from "react";
import AddNotes from "./pages/AddNotes";
import Tasks from "./pages/Tasks";
import Today from "./pages/Today";

const pages = { "Add notes": AddNotes, Today, Tasks };

export default function App() {
  const [name, setName] = useState<keyof typeof pages>("Add notes");
  const Page = pages[name];

  return (
    <main>
      <h1>AI Organiser</h1>
      <nav>
        {(Object.keys(pages) as (keyof typeof pages)[]).map((p) => (
          <button key={p} aria-pressed={p === name} onClick={() => setName(p)}>
            {p}
          </button>
        ))}
      </nav>
      <Page />
    </main>
  );
}
