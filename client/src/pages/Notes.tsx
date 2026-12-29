import { useEffect, useState } from "react";
import { getNotes } from "../api";
import { Card, List, Muted, Title } from "./style/styles";

export default function Notes() {
  const [notes, setNotes] = useState<Awaited<ReturnType<typeof getNotes>>>([]);
  const [error, setError] = useState("");

  useEffect(() => {
    getNotes().then(setNotes).catch((e: Error) => setError(e.message));
  }, []);

  return (
    <>
      <Title>Notes</Title>
      {error && <p role="alert">{error}</p>}
      {notes.length === 0 && <p>No notes yet.</p>}
      <List>
        {notes.map((n) => (
          <Card key={n.id}>
            <Muted>{n.today}</Muted>
            {n.summary}
            <details>
              <summary>Original note</summary>
              <Muted style={{ whiteSpace: "pre-wrap" }}>{n.text}</Muted>
            </details>
          </Card>
        ))}
      </List>
    </>
  );
}
