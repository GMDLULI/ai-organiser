import { randomUUID } from "node:crypto";
import { mkdir, readdir, unlink, writeFile } from "node:fs/promises";
import { basename } from "node:path";
import { userDir } from "../services/currentUser.js";

const filesDir = () => `${userDir()}files/`;

export async function saveFile(name: string, data: Buffer) {
  await mkdir(filesDir(), { recursive: true });
  const safe = basename(name).replace(/[^\w.\- ]/g, "_").slice(-100);
  await writeFile(`${filesDir()}${randomUUID()}__${safe}`, data);
}

export async function listFiles() {
  const stored = await readdir(filesDir()).catch(() => [] as string[]);
  return stored.map((id) => ({ id, name: id.slice(id.indexOf("__") + 2) }));
}

// Only ids that are really in the folder are accepted, so paths can't escape it.
export async function findFile(id: string) {
  const file = (await listFiles()).find((f) => f.id === id);
  return file && { ...file, path: `${filesDir()}${file.id}` };
}

export const removeFile = (path: string) => unlink(path);
