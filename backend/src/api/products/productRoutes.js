import express from "express";
import pool from "../../config/db.js";
import { protectRoute } from "../../middleware/authMiddleware.js";

const router = express.Router();

const handleErrors = (error, res, customMessage = "Ошибка сервера") => {
  console.error(customMessage, error);
  res.status(500).json({ message: customMessage });
};

// List products (public)
router.get("/", async (req, res) => {
  try {
    const { category, categoryId, size, color, price } = req.query;
    const categoryFilter = category || categoryId;

    let query = "SELECT * FROM products WHERE is_visible = TRUE";
    const params = [];

    if (categoryFilter) {
      query += ` AND category = $${params.length + 1}`;
      params.push(categoryFilter);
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
      const [minPrice, maxPrice] = String(price).split("-");
      query += ` AND price BETWEEN $${params.length + 1} AND $${params.length + 2}`;
      params.push(minPrice, maxPrice);
    }

    const result = await pool.query(query, params);
    res.json(result.rows);
  } catch (error) {
    handleErrors(error, res, "Ошибка получения продуктов");
  }
});

// Product by ID (public)
router.get("/:id", async (req, res) => {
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
      return res.status(404).json({ message: "Продукт не найден" });
    }

    res.json(result.rows[0]);
  } catch (error) {
    handleErrors(error, res, "Ошибка получения продукта");
  }
});

// Create product (auth required)
router.post("/", protectRoute, async (req, res) => {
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
      category,
    } = req.body;

    if (!title || !price || !description) {
      return res
        .status(400)
        .json({ message: "Поля title, price и description обязательны" });
    }

    const result = await pool.query(
      `
      INSERT INTO products 
      (title, price, description, colors, sizes, images, videos, is_visible, sku, model_parameters, temperature_range, category) 
      VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12) 
      RETURNING id, title, price, description, colors, sizes, images, videos, is_visible, sku, model_parameters, temperature_range, category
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
        category || null,
      ]
    );

    res.status(201).json(result.rows[0]);
  } catch (error) {
    handleErrors(error, res, "Ошибка создания продукта");
  }
});

// Update product (auth required)
router.put("/:id", protectRoute, async (req, res) => {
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
      category,
    } = req.body;

    if (!title || !price || !description) {
      return res
        .status(400)
        .json({ message: "Поля title, price и description обязательны" });
    }

    const result = await pool.query(
      `
      UPDATE products 
      SET title = $1, price = $2, description = $3, colors = $4, sizes = $5, 
          images = $6, videos = $7, is_visible = $8, sku = $9, 
          model_parameters = $10, temperature_range = $11, category = COALESCE($12, category), updated_at = NOW() 
      WHERE id = $13 
      RETURNING id, title, price, description, colors, sizes, images, videos, is_visible, sku, model_parameters, temperature_range, category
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
        category ?? null,
        id,
      ]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ message: "Продукт не найден" });
    }

    res.json(result.rows[0]);
  } catch (error) {
    handleErrors(error, res, "Ошибка обновления продукта");
  }
});

// Delete product (auth required)
router.delete("/:id", protectRoute, async (req, res) => {
  try {
    const { id } = req.params;

    const result = await pool.query(
      "DELETE FROM products WHERE id = $1 RETURNING id, title",
      [id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ message: "Продукт не найден" });
    }

    res.json({ message: "Продукт успешно удалён", product: result.rows[0] });
  } catch (error) {
    handleErrors(error, res, "Ошибка удаления продукта");
  }
});

export default router;
