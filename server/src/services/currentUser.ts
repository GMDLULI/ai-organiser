import { AsyncLocalStorage } from "node:async_hooks";
import { fileURLToPath } from "node:url";

/** Remembers which user the current request belongs to. */
export const currentUser = new AsyncLocalStorage<string>();

export const dataDir = fileURLToPath(new URL("../../data/", import.meta.url));

export function userDir() {
  const id = currentUser.getStore();
  if (!id) throw new Error("No logged-in user");
  return `${dataDir}users/${id}/`;
}
