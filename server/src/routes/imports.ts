import express, { Router } from "express";
import { importFile } from "../controllers/imports.js";

export default Router().post("/", express.raw({ type: "application/octet-stream", limit: "25mb" }), importFile);
