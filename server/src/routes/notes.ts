import { Router } from "express";
import { createNote } from "../controllers/notes.js";

export default Router().post("/", createNote);
