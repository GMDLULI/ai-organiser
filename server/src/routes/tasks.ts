import { Router } from "express";
import { deleteTask, listTasks, updateTask } from "../controllers/tasks.js";

export default Router().get("/", listTasks).patch("/:id", updateTask).delete("/:id", deleteTask);
