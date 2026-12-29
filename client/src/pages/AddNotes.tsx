import { useState } from "react";
import styled from "styled-components";
import { addNote } from "../api";
import { Button, Title, Area } from "./style/styles";
import Importer from "../components/Importer";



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
      <Title>Add notes</Title>
      <Importer onText={(added) => setText((current) => (current ? `${current}\n\n${added}` : added))} />
      <label htmlFor="notes">Your messy notes</label>
      <Area id="notes" rows={10} value={text} onChange={(e) => setText(e.target.value)} />
      <Button $primary onClick={organise} disabled={loading || !text.trim() || text.length > 12000}>
        {loading ? "Organising…" : "Organise"}
      </Button>
      {text.length > 12000 && <p role="alert">Too long: trim to 12,000 characters (now {text.length}).</p>}
      <p role="status">{message}</p>
    </section>
  );
}
