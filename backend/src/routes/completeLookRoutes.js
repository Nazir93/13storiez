import express from 'express';
import { getCompleteLook } from '../controllers/completeLookController.js';

const router = express.Router();

router.get('/:id/complete-look', getCompleteLook);

// Экспорт по умолчанию
export default router;
