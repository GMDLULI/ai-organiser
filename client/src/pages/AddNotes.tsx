import { useState } from "react";
import { addNote } from "../api";

export default function AddNotes() {
  const [text, setText] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  async function organise() {
    setLoading(true);
    setMessage("");
    try {
      const { summary, added } = await addNote(text);
      setMessage(`${summary} (${added} new task(s) saved.)`);
    } catch (e) {
      setMessage(e instanceof Error ? e.message : "Something went wrong.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <section>
      <label htmlFor="notes">Your messy notes</label>
      <textarea id="notes" rows={10} value={text} onChange={(e) => setText(e.target.value)} />
      <button onClick={organise} disabled={loading || !text.trim()}>
        {loading ? "Organising…" : "Organise"}
      </button>
      <p role="status">{message}</p>
    </section>
  );
}
