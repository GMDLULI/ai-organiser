import { mkdir, readFile, writeFile } from "node:fs/promises";
import type { Note, Task } from "../../../shared/schemas.js";
import { userDir } from "../services/currentUser.js";

type Db = { notes: (Note & { id: string; summary: string })[]; tasks: Task[] };

export async function read(): Promise<Db> {
  try {
    return JSON.parse(await readFile(`${userDir()}db.json`, "utf8"));
  } catch (error) {
    // Only a missing file means "empty". A broken file must not be overwritten.
    if ((error as NodeJS.ErrnoException).code === "ENOENT") return { notes: [], tasks: [] };
    throw error;
  }
}

export async function write(db: Db) {
  await mkdir(userDir(), { recursive: true });
  await writeFile(`${userDir()}db.json`, JSON.stringify(db, null, 2));
}
