// routes/stylistIdeaRoutes.js
import express from 'express';
import { getStylistIdeas, createIdea } from '../controllers/stylistIdeaController.js';

const router = express.Router();

// Получить идеи для конкретного товара (GET /api/stylist-ideas/:id/ideas)
router.get('/:id/ideas', getStylistIdeas);

// Создать новую идею (POST /api/stylist-ideas)
router.post('/', createIdea);

export default router;
