import Groq, { toFile } from "groq-sdk";
import mammoth from "mammoth";
import { extractText, getDocumentProxy } from "unpdf";

const AUDIO = ["flac", "mp3", "mp4", "mpeg", "mpga", "m4a", "ogg", "wav", "webm"];

/** Turns any supported file into plain text. */
export async function toText(data: Buffer, filename: string): Promise<string> {
  const ext = filename.split(".").pop()?.toLowerCase() ?? "";

  if (ext === "txt" || ext === "md") return data.toString("utf8");

  if (ext === "pdf") {
    const pdf = await getDocumentProxy(new Uint8Array(data));
    const { text } = await extractText(pdf, { mergePages: true });
    return text;
  }

  if (ext === "docx") return (await mammoth.extractRawText({ buffer: data })).value;

  // WhatsApp voice notes are .opus files, which are Ogg audio inside.
  const audioExt = ext === "opus" ? "ogg" : ext;
  if (AUDIO.includes(audioExt)) {
    const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });
    const result = await groq.audio.transcriptions.create({
      file: await toFile(data, `note.${audioExt}`),
      model: "whisper-large-v3-turbo",
    });
    return result.text;
  }

  throw new Error("UNSUPPORTED");
}
