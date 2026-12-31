import express from "express";
import auth from "./routes/auth.js";
import { currentUser } from "./services/currentUser.js";
import { sessionUser } from "./services/session.js";
import notes from "./routes/notes.js";
import tasks from "./routes/tasks.js";
import imports from "./routes/imports.js";
import library from "./routes/library.js";

const app = express();
app.use(express.json());
app.use("/api/auth", auth);

// Everything below needs a logged-in user.
app.use("/api", (req, res, next) => {
  const id = sessionUser(req);
  if (!id) return void res.status(401).json({ error: "Please log in." });
  currentUser.run(id, next);
});
app.use("/api/notes", notes);
app.use("/api/tasks", tasks);
app.use("/api/import", imports);
app.use("/api/library", library);

app.listen(3001, "127.0.0.1", () => console.log("API on http://localhost:3001"));
