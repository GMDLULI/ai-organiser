import type { Request, Response } from "express";
import { read, write } from "../models/jsonStore.js";
import { byUrgency, forToday } from "../services/priority.js";

export async function listTasks(req: Request, res: Response) {
  const today = String(req.query.today ?? "");
  const { tasks } = await read();
  res.json(req.query.view === "today" ? forToday(tasks, today) : [...tasks].sort(byUrgency(today)));
}

export async function updateTask(req: Request, res: Response) {
  const db = await read();
  const task = db.tasks.find((t) => t.id === req.params.id);
  if (!task || typeof req.body?.done !== "boolean") return res.sendStatus(400);
  task.done = req.body.done;
  task.doneAt = task.done ? new Date().toLocaleDateString("en-CA") : undefined;
  await write(db);
  res.json(task);
}

export async function deleteTask(req: Request, res: Response) {
  const db = await read();
  db.tasks = db.tasks.filter((t) => t.id !== req.params.id);
  await write(db);
  res.sendStatus(204);
}
