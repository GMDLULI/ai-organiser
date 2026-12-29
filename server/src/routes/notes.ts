import { Router } from "express";
import { createNote, listNotes } from "../controllers/notes.js";

export default Router().get("/", listNotes).post("/", createNote);
