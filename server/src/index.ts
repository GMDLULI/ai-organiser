import express from "express";
import notes from "./routes/notes.js";
import tasks from "./routes/tasks.js";
import imports from "./routes/imports.js";
import library from "./routes/library.js";

const app = express();
app.use(express.json());
app.use("/api/notes", notes);
app.use("/api/tasks", tasks);
app.use("/api/import", imports);
app.use("/api/library", library);

app.listen(3001, "127.0.0.1", () => console.log("API on http://localhost:3001"));
