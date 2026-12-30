import type { Task } from "../../shared/schemas";

export const todayDate = () => new Date().toLocaleDateString("en-CA");

async function request<T>(path: string, method = "GET", body?: unknown): Promise<T> {
  const res = await fetch(`/api${path}`, {
    method,
    headers: { "Content-Type": "application/json" },
    body: body ? JSON.stringify(body) : undefined,
  });
  const data = res.status === 204 ? undefined : await res.json().catch(() => undefined);
  if (!res.ok) throw new Error(data?.error ?? "Something went wrong. Is the server running?");
  return data as T;
}

export const addNote = (text: string) =>
  request<{ summary: string; added: number }>("/notes", "POST", { text, today: todayDate() });

export const getTasks = (view: "all" | "today") => 
  request<Task[]>(`/tasks?view=${view}&today=${todayDate()}`);

export const setDone = (id: string, done: boolean) => 
  request<Task>(`/tasks/${id}`, "PATCH", { done });

export const removeTask = (id: string) => 
  request<void>(`/tasks/${id}`, "DELETE");

export const removeNotes = (id: string) => 
  request<void>(`/notes/${id}`, "DELETE");

export async function importFile(file: Blob, name: string) {
  const res = await fetch(`/api/import?name=${encodeURIComponent(name)}`, {
    method: "POST",
    headers: { "Content-Type": "application/octet-stream" },
    body: file,
  });
  const data = await res.json().catch(() => undefined);
  if (!res.ok) throw new Error(data?.error ?? "Upload failed. Files must be under 25 MB.");
  return data.text as string;
}

export const getNotes = () => request<{ id: string; summary: string; text: string; today: string }[]>("/notes");
export const getFiles = () => request<{ id: string; name: string }[]>("/library");
export const removeStoredFile = (id: string) => request<void>(`/library/${encodeURIComponent(id)}`, "DELETE");
