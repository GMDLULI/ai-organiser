import { createHmac, randomBytes, scryptSync, timingSafeEqual } from "node:crypto";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import type { Request, Response } from "express";
import { dataDir } from "./currentUser.js";

const WEEK = 7 * 24 * 60 * 60 * 1000;

function loadSecret() {
  mkdirSync(dataDir, { recursive: true });
  try {
    writeFileSync(`${dataDir}secret`, randomBytes(32).toString("hex"), { flag: "wx" });
  } catch {
    // It already exists, so keep it.
  }
  return readFileSync(`${dataDir}secret`, "utf8");
}
const secret = loadSecret();
const sign = (value: string) => createHmac("sha256", secret).update(value).digest("hex");
const same = (a: string, b: string) => a.length === b.length && timingSafeEqual(Buffer.from(a), Buffer.from(b));

export const hashPassword = (password: string, salt: string) => scryptSync(password, salt, 64).toString("hex");
export const checkPassword = (password: string, salt: string, hash: string) => same(hashPassword(password, salt), hash);

export function startSession(res: Response, userId: string) {
  const value = `${userId}.${Date.now() + WEEK}`;
  res.cookie("session", `${value}.${sign(value)}`, { httpOnly: true, sameSite: "strict", maxAge: WEEK });
}

export function sessionUser(req: Request) {
  const token = req.headers.cookie?.match(/(?:^|; )session=([^;]+)/)?.[1] ?? "";
  const [id, expires, signature = ""] = token.split(".");
  if (!same(signature, sign(`${id}.${expires}`)) || Number(expires) < Date.now()) return null;
  return id;
}
