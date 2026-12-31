import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dataDir } from "../services/currentUser.js";

export type User = { id: string; name: string; email: string; salt: string; hash: string };

export async function readUsers(): Promise<User[]> {
  try {
    return JSON.parse(await readFile(`${dataDir}users.json`, "utf8"));
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === "ENOENT") return [];
    throw error;
  }
}

export async function writeUsers(users: User[]) {
  await mkdir(dataDir, { recursive: true });
  await writeFile(`${dataDir}users.json`, JSON.stringify(users, null, 2));
}
