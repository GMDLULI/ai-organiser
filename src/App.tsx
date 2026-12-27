import { useState } from "react";
import { ExtractionSchema, type Extraction } from "./types";

export default function App() {
  const [notes, setNotes] = useState("");
  const [result, setResult] = useState<Extraction | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function organise() {
    setLoading(true);
    setError("");
    setResult(null);
    try {
      const today = new Date().toLocaleDateString("en-CA"); // local YYYY-MM-DD
      const res = await fetch("/api/extract", {
        method: "POST",
        body: JSON.stringify({ notes, today }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      setResult(ExtractionSchema.parse(data));
    } catch (e) {
      setError(e instanceof Error ? e.message : "Something went wrong.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main>
      <h1>AI Organiser</h1>
      <label htmlFor="notes">Your messy notes</label>
      <textarea id="notes" rows={10} value={notes} onChange={(e) => setNotes(e.target.value)} />
      <button onClick={organise} disabled={loading || !notes.trim()}>
        {loading ? "Organising…" : "Organise"}
      </button>

      {error && <p role="alert">{error}</p>}

      {result && (
        <section>
          <h2>Summary</h2>
          <p>{result.summary}</p>
          <h2>Action items</h2>
          {result.actionItems.length === 0 && <p>No action items found.</p>}
          <ul>
            {result.actionItems.map((item, i) => (
              <li key={i}>
                <strong>{item.task}</strong>
                <div>
                  {item.owner ?? "No owner"} · {item.dueDate ?? "No due date"} · {item.priority}
                </div>
                <blockquote>“{item.sourceQuote}”</blockquote>
              </li>
            ))}
          </ul>
        </section>
      )}
    </main>
  );
}