import { Router } from "express";
import { createNote, listNotes, deleteNote } from "../controllers/notes.js";

export default Router().get("/", listNotes).post("/", createNote).delete("/:id", deleteNote);