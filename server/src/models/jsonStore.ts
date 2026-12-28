import { mkdir, readFile, writeFile } from "node:fs/promises";
import type { Note, Task } from "../../../shared/schemas.js";

type Db = { notes: (Note & { id: string; summary: string })[]; tasks: Task[] };

const dir = new URL("../../data/", import.meta.url);
const file = new URL("db.json", dir);

export async function read(): Promise<Db> {
  try {
    return JSON.parse(await readFile(file, "utf8"));
  } catch (error) {
    // Only a missing file means "empty". A broken file must not be overwritten.
    if ((error as NodeJS.ErrnoException).code === "ENOENT") return { notes: [], tasks: [] };
    throw error;
  }
}

export async function write(db: Db) {
  await mkdir(dir, { recursive: true });
  await writeFile(file, JSON.stringify(db, null, 2));
}
