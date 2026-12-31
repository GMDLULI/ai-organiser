import { randomBytes, randomUUID } from "node:crypto";
import { Router } from "express";
import { z } from "zod";
import { readUsers, writeUsers, type User } from "../models/userStore.js";
import { checkPassword, hashPassword, sessionUser, startSession } from "../services/session.js";

const Login = z.object({ email: z.string().trim().toLowerCase().pipe(z.email()), password: z.string().min(8).max(100) });
const Register = Login.extend({ name: z.string().trim().min(1).max(40) });
const publicUser = ({ id, name, email }: User) => ({ id, name, email });

export default Router()
  .post("/register", async (req, res) => {
    const input = Register.safeParse(req.body);
    if (!input.success) return void res.status(400).json({ error: "Enter a name, a valid email and a password of 8+ characters." });
    const { name, email, password } = input.data;
    const users = await readUsers();
    if (users.some((u) => u.email === email)) return void res.status(409).json({ error: "That email already has an account." });

    const salt = randomBytes(16).toString("hex");
    const user = { id: randomUUID(), name, email, salt, hash: hashPassword(password, salt) };
    await writeUsers([...users, user]);
    startSession(res, user.id);
    res.status(201).json(publicUser(user));
  })
  .post("/login", async (req, res) => {
    const input = Login.safeParse(req.body);
    const user = input.success ? (await readUsers()).find((u) => u.email === input.data.email) : undefined;
    if (!input.success || !user || !checkPassword(input.data.password, user.salt, user.hash)) {
      return void res.status(401).json({ error: "Wrong email or password." });
    }
    startSession(res, user.id);
    res.json(publicUser(user));
  })
  .get("/me", async (req, res) => {
    const id = sessionUser(req);
    const user = (await readUsers()).find((u) => u.id === id);
    if (!user) return void res.status(401).json({ error: "Not logged in." });
    res.json(publicUser(user));
  })
  .post("/logout", (_req, res) => {
    res.clearCookie("session").sendStatus(204);
  });
