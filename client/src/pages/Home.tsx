import { useState } from "react";
import { LoaderCircle, Send } from "lucide-react";
import styled from "styled-components";
import { addNote } from "../api";
import Importer from "../components/Importer";
import { IconButton, Muted, Title } from "./style/styles";

const Area = styled.textarea`
  display: block; width: 100%; margin-bottom: .75rem; padding: .9rem; font: inherit; resize: vertical;
  border: 1px solid var(--line); border-radius: .75rem; background: var(--card); color: var(--text);
`;

export default function Home() {
  const [text, setText] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const tooLong = text.length > 12000;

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
      <Title>Welcome to AI Organiser</Title>
      <Muted as="p">Turn messy notes, documents and voice notes into a short summary and a clear list of tasks.</Muted>

      <Area
        aria-label="Your messy notes"
        placeholder="Paste or type your notes here…"
        rows={10}
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      <Importer onText={(added) => setText((current) => (current ? `${current}\n\n${added}` : added))}>
        <IconButton $primary title="Organise" aria-label="Organise" onClick={organise} disabled={loading || tooLong || !text.trim()}>
          {loading ? <LoaderCircle size={20} /> : <Send size={20} />}
        </IconButton>
      </Importer>

      {tooLong && <p role="alert">Too long: trim to 12,000 characters (now {text.length}).</p>}
      <p role="status">{loading ? "Organising…" : message}</p>
    </section>
  );
}
