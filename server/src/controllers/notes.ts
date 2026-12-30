import { randomUUID } from "node:crypto";
import type { Request, Response } from "express";
import { NoteSchema, type Task } from "../../../shared/schemas.js";
import { read, write } from "../models/jsonStore.js";
import { extract } from "../services/extraction.js";
import { isProven } from "../services/proof.js";

export async function listNotes(_req: Request, res: Response) {
  res.json((await read()).notes.reverse());
}

export async function createNote(req: Request, res: Response) {
  const note = NoteSchema.safeParse(req.body);
  if (!note.success) {
    return res.status(400).json({ error: "Paste between 1 and 12,000 characters." });
  }

  try {
    const { summary, actionItems } = await extract(note.data);
    const noteId = randomUUID();
    const db = await read();
    const key = (t: { task: string; dueDate: string | null }) => `${t.task.toLowerCase()}|${t.dueDate}`;
    const existing = new Set(db.tasks.map(key));

    const added: Task[] = actionItems
      .filter((item) => !existing.has(key(item)))
      .map((item) => ({
        ...item,
        id: randomUUID(),
        noteId,
        done: false,
        verified: isProven(item.sourceQuote, note.data.text),
      }));

    db.notes.push({ id: noteId, summary, ...note.data });
    db.tasks.push(...added);
    await write(db);
    res.status(201).json({ summary, added: added.length });
  } catch (error) {
    console.error(error);
    res.status(502).json({ error: "Could not read those notes. Try again in a minute." });
  }
}

export async function deleteNote(req: Request, res: Response) {
  const db = await read();
  db.notes = db.notes.filter((n) => n.id !== req.params.id);
  await write(db);
  res.sendStatus(204);
}
