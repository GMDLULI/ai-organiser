import { useEffect, useRef, useState } from "react";
import { importFile } from "../api";
import { Button, Muted, Row } from "../pages/style/styles";


export default function Importer({ onText }: { onText: (text: string) => void }) {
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

  return (
    <Row>
      <Button type="button" onClick={recording ? stop : start}>
        {recording ? "⏹ Stop recording" : "🎙 Record voice note"}
      </Button>
      <label>
        Or choose a file{" "}
        <input
          type="file"
          accept=".txt,.md,.pdf,.docx,.opus,audio/*"
          disabled={recording}
          onChange={(e) => {
            const file = e.target.files?.[0];
            if (file) void send(file, file.name);
            e.target.value = "";
          }}
        />
      </label>
      <Muted role="status">{status}</Muted>
    </Row>
  );
}
