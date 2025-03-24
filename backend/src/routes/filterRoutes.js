import express from 'express';
import pool from '../config/db.js';

const router = express.Router();

// Получить фильтры по категории
router.get('/:categoryId', async (req, res) => {
  const { categoryId } = req.params;

  try {
    const result = await pool.query(
      `SELECT filter_type, filter_value 
       FROM filters 
       WHERE category_id = $1`,
      [categoryId]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ message: "Фильтры для указанной категории не найдены" });
    }

    const groupedFilters = result.rows.reduce((acc, filter) => {
      if (!acc[filter.filter_type]) {
        acc[filter.filter_type] = [];
      }
      acc[filter.filter_type].push(filter.filter_value);
      return acc;
    }, {});

    res.status(200).json(groupedFilters);
  } catch (error) {
    console.error("Ошибка получения фильтров:", error);
    res.status(500).json({ message: "Ошибка сервера. Попробуйте позже." });
  }
});

export default router;
