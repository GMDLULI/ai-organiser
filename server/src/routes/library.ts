import { Router } from "express";
import { findFile, listFiles, removeFile } from "../models/fileStore.js";

export default Router()
  .get("/", async (_req, res) => {
    res.json(await listFiles());
  })
  .get("/:id", async (req, res) => {
    const file = await findFile(req.params.id);
    if (!file) return void res.sendStatus(404);
    res.download(file.path, file.name);
  })
  .delete("/:id", async (req, res) => {
    const file = await findFile(req.params.id);
    if (file) await removeFile(file.path);
    res.sendStatus(204);
  });
