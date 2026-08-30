import express from "express";
import {
  getStylistIdeas,
  createIdea,
} from "../controllers/stylistIdeaController.js";
import { protectRoute } from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/:id/ideas", getStylistIdeas);
router.post("/", protectRoute, createIdea);

export default router;
