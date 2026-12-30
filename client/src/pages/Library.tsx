import { useEffect, useState } from "react";
import { getFiles, removeStoredFile } from "../api";
import { Button, List, Title } from "./style/styles";
import {LibraryCard} from "./style/LibraryStyle";

export default function Library() {
  const [files, setFiles] = useState<{ id: string; name: string }[]>([]);
  const [error, setError] = useState("");
  const load = () => getFiles().then(setFiles).catch((e: Error) => setError(e.message));

  useEffect(() => {
    void load();
  }, []);

  return (
    <>
      <Title>Library</Title>
      {error && <p role="alert">{error}</p>}
      {files.length === 0 && <p>No files yet. Upload one from Add notes.</p>}
      <List>
        {files.map((f) => (
          <LibraryCard key={f.id}>
            <a href={`/api/library/${encodeURIComponent(f.id)}`}>{f.name}</a>{" "}
            <Button onClick={() => removeStoredFile(f.id).then(load).catch((e: Error) => setError(e.message))}>Delete</Button>
          </LibraryCard>
        ))}
      </List>
    </>
  );
}
