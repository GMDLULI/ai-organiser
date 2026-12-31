import { useEffect, useRef, useState, type ReactNode } from "react";
import { Mic, Paperclip, Square } from "lucide-react";
import styled from "styled-components";
import { importFile } from "../api";
import { IconButton, Muted } from "../pages/style/styles";
const Row = styled.div` display: flex; gap: .5rem; align-items: center; `;

type Props = { onText: (text: string) => void; children?: ReactNode };

export default function Importer({ onText, children }: Props) {
  const picker = useRef<HTMLInputElement>(null);
  const [status, setStatus] = useState("");
  const [recording, setRecording] = useState(false);
  const recorder = useRef<MediaRecorder | null>(null);

  // Release the microphone if the user leaves the page mid-recording.
  useEffect(
    () => () => {
      const r = recorder.current;
      if (r && r.state !== "inactive") {
        r.onstop = null;
        r.stop();
        r.stream.getTracks().forEach((t) => t.stop());
      }
    },
    [],
  );

  async function send(file: Blob, name: string) {
    setStatus("Reading…");
    try {
      onText(await importFile(file, name));
      setStatus("Added below. Check it, then press Organise.");
    } catch (e) {
      setStatus(e instanceof Error ? e.message : "Upload failed.");
    }
  }

  async function start() {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const r = new MediaRecorder(stream);
      const chunks: Blob[] = [];
      r.ondataavailable = (e) => chunks.push(e.data);
      r.onstop = () => {
        stream.getTracks().forEach((t) => t.stop());
        const ext = r.mimeType.includes("mp4") ? "mp4" : r.mimeType.includes("ogg") ? "ogg" : "webm";
        void send(new Blob(chunks, { type: r.mimeType }), `recording.${ext}`);
      };
      r.start();
      recorder.current = r;
      setRecording(true);
      setStatus("Recording…");
    } catch {
      setStatus("Microphone not available. Check your browser permissions.");
    }
  }

  function stop() {
    recorder.current?.stop();
    setRecording(false);
  }

  const micLabel = recording ? "Stop recording" : "Record voice note";

  return (
    <>
      <Row>
        <IconButton type="button" title={micLabel} aria-label={micLabel} onClick={recording ? stop : start}>
          {recording ? <Square size={20} /> : <Mic size={20} />}
        </IconButton>
        <IconButton type="button" title="Add a document or audio file" aria-label="Add a document or audio file" disabled={recording} onClick={() => picker.current?.click()}>
          <Paperclip size={20} />
        </IconButton>
        <input
          ref={picker}
          hidden
          type="file"
          accept=".txt,.md,.pdf,.docx,.opus,audio/*"
          onChange={(e) => {
            const file = e.target.files?.[0];
            if (file) void send(file, file.name);
            e.target.value = "";
          }}
        />
        {children}
      </Row>
      <Muted role="status">{status}</Muted>
    </>
  );
}
