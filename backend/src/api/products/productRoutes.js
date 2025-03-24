import express from 'express';
import pool from '../../config/db.js'; // Подключение к базе данных

const router = express.Router();

// Middleware для обработки ошибок
const handleErrors = (error, res, customMessage = 'Ошибка сервера') => {
  console.error(customMessage, error);
  res.status(500).json({ message: customMessage });
};

// Получение всех продуктов
router.get('/', async (req, res) => {
  try {
    const { category, size, color, price } = req.query;

    let query = 'SELECT * FROM products WHERE is_visible = TRUE';
    const params = [];

    if (category) {
      query += ` AND category = $${params.length + 1}`;
      params.push(category);
    }
    if (size) {
      query += ` AND $${params.length + 1} = ANY(sizes)`;
      params.push(size);
    }
    if (color) {
      query += ` AND $${params.length + 1} = ANY(colors)`;
      params.push(color);
    }
    if (price) {
      const [minPrice, maxPrice] = price.split('-');
      query += ` AND price BETWEEN $${params.length + 1} AND $${params.length + 2}`;
      params.push(minPrice, maxPrice);
    }

    const result = await pool.query(query, params);
    res.json(result.rows);
  } catch (error) {
    handleErrors(error, res, 'Ошибка получения продуктов');
  }
});

// Получение продукта по ID
router.get('/:id', async (req, res) => {
  try {
    const { id } = req.params;

    const result = await pool.query(
      `
      SELECT 
        id, 
        title, 
        price, 
        old_price AS "oldPrice", 
        description, 
        colors, 
        sizes, 
        ARRAY_TO_JSON(images) AS images, 
        ARRAY_TO_JSON(videos) AS videos, 
        created_at AS "createdAt", 
        is_visible AS "isVisible",
        sku,
        model_parameters AS "modelParameters",
        temperature_range AS "temperatureRange"
      FROM products 
      WHERE id = $1
    `,
      [id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ message: 'Продукт не найден' });
    }

    res.json(result.rows[0]);
  } catch (error) {
    handleErrors(error, res, 'Ошибка получения продукта');
  }
});

// Создание нового продукта
router.post('/', async (req, res) => {
  try {
    const {
      title,
      price,
      description,
      colors,
      sizes,
      images,
      videos,
      isVisible,
      sku,
      modelParameters,
      temperatureRange,
    } = req.body;

    // Валидация
    if (!title || !price || !description) {
      return res.status(400).json({ message: 'Поля title, price и description обязательны' });
    }

    const result = await pool.query(
      `
      INSERT INTO products 
      (title, price, description, colors, sizes, images, videos, is_visible, sku, model_parameters, temperature_range) 
      VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11) 
      RETURNING *
      `,
      [
        title,
        price,
        description,
        colors || [],
        sizes || [],
        images || [],
        videos || [],
        isVisible || false,
        sku,
        modelParameters,
        temperatureRange,
      ]
    );

    res.status(201).json(result.rows[0]);
  } catch (error) {
    handleErrors(error, res, 'Ошибка создания продукта');
  }
});

// Обновление продукта по ID
router.put('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const {
      title,
      price,
      description,
      colors,
      sizes,
      images,
      videos,
      isVisible,
      sku,
      modelParameters,
      temperatureRange,
    } = req.body;

    // Валидация
    if (!title || !price || !description) {
      return res.status(400).json({ message: 'Поля title, price и description обязательны' });
    }

    const result = await pool.query(
      `
      UPDATE products 
      SET title = $1, price = $2, description = $3, colors = $4, sizes = $5, 
          images = $6, videos = $7, is_visible = $8, sku = $9, 
          model_parameters = $10, temperature_range = $11, updated_at = NOW() 
      WHERE id = $12 
      RETURNING *
      `,
      [
        title,
        price,
        description,
        colors || [],
        sizes || [],
        images || [],
        videos || [],
        isVisible || false,
        sku,
        modelParameters,
        temperatureRange,
        id,
      ]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ message: 'Продукт не найден' });
    }

    res.json(result.rows[0]);
  } catch (error) {
    handleErrors(error, res, 'Ошибка обновления продукта');
  }
});

// Удаление продукта по ID
router.delete('/:id', async (req, res) => {
  try {
    const { id } = req.params;

    const result = await pool.query('DELETE FROM products WHERE id = $1 RETURNING *', [id]);

    if (result.rows.length === 0) {
      return res.status(404).json({ message: 'Продукт не найден' });
    }

    res.json({ message: 'Продукт успешно удалён', product: result.rows[0] });
  } catch (error) {
    handleErrors(error, res, 'Ошибка удаления продукта');
  }
});

export default router;
