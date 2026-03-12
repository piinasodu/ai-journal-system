import express from "express";
import {
  createEntry,
  getEntries,
  analyzeEntry,
  getInsights,
} from "../controllers/journalController.js";

const router = express.Router();

router.post("/", createEntry);
router.get("/:userId", getEntries);
router.post("/analyze", analyzeEntry);
router.get("/insights/:userId", getInsights);

export default router;