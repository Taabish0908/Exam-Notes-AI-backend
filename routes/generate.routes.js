import express from "express";
import isAuth from "../middleware/isAuth.js";
import { generateNotes } from "../controllers/generate.controller.js";
import { getMyNotes, getSingleNote } from "../controllers/notes.controller.js";
const router = express.Router();

router.post("/generate-notes", isAuth, generateNotes);
router.get("/getnotes", isAuth, getMyNotes);
router.get("/:id", isAuth, getSingleNote);

export default router;
