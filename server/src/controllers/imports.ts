import type { Request, Response } from "express";
import { saveFile } from "../models/fileStore.js";
import { toText } from "../services/importFile.js";

export async function importFile(req: Request, res: Response) {
  if (!Buffer.isBuffer(req.body) || req.body.length === 0) {
    return res.status(400).json({ error: "That file is empty." });
  }

  try {
    const name = String(req.query.name ?? "");
    const text = (await toText(req.body, name)).trim();
    if (!text) return res.status(422).json({ error: "No text or speech found in that file." });
    await saveFile(name, req.body);
    res.json({ text });
  } catch (error) {
    if (error instanceof Error && error.message === "UNSUPPORTED") {
      return res.status(415).json({ error: "Use a txt, md, pdf, docx or audio file." });
    }
    console.error(error);
    res.status(502).json({ error: "Could not read that file. Check it, or try again in a minute." });
  }
}
