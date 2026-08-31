import express from "express";
import {
  getStylistIdeas,
  createIdea,
} from "../controllers/stylistIdeaController.js";
import { protectRoute } from "../middleware/authMiddleware.js";
import { validate } from "../middleware/validate.js";
import { stylistIdeaCreateSchema } from "../validators/productValidators.js";

const router = express.Router();

router.get("/:id/ideas", getStylistIdeas);
router.post("/", protectRoute, validate(stylistIdeaCreateSchema), createIdea);

export default router;
