import express from "express";
import { pdfGenerate } from "../controllers/pdfController.js";

const router = express.Router();
router.post("/generate-pdf", pdfGenerate);
export default router;
