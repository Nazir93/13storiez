import express from "express";
import pool from "../../config/db.js";
import { protectRoute } from "../../middleware/authMiddleware.js";
import { validate } from "../../middleware/validate.js";
import {
  productCreateSchema,
  productUpdateSchema,
  productListQuerySchema,
} from "../../validators/productValidators.js";
import { asyncHandler, AppError } from "../../utils/errors.js";

const router = express.Router();

const PRODUCT_PUBLIC_COLUMNS = `
  id,
  title,
  price,
  old_price AS "oldPrice",
  description,
  colors,
  sizes,
  COALESCE(ARRAY_TO_JSON(images), '[]'::json) AS images,
  COALESCE(ARRAY_TO_JSON(videos), '[]'::json) AS videos,
  created_at AS "createdAt",
  is_visible AS "isVisible",
  sku,
  model_parameters AS "modelParameters",
  temperature_range AS "temperatureRange",
  category
`;

router.get(
  "/",
  validate(productListQuerySchema, "query"),
  asyncHandler(async (req, res) => {
    const { category, categoryId, size, color, price, q, limit, offset } =
      req.query;
    const categoryFilter = category ?? categoryId;

    const conditions = ["is_visible = TRUE"];
    const params = [];

    if (categoryFilter != null && categoryFilter !== "") {
      params.push(String(categoryFilter));
      conditions.push(`category = $${params.length}`);
    }
    if (size) {
      params.push(size);
      conditions.push(`$${params.length} = ANY(sizes)`);
    }
    if (color) {
      params.push(color);
      conditions.push(`$${params.length} = ANY(colors)`);
    }
    if (price) {
      const [minPrice, maxPrice] = String(price).split("-");
      params.push(minPrice, maxPrice);
      conditions.push(
        `price BETWEEN $${params.length - 1} AND $${params.length}`
      );
    }
    if (q) {
      params.push(`%${q}%`);
      conditions.push(
        `(title ILIKE $${params.length} OR description ILIKE $${params.length} OR COALESCE(sku, '') ILIKE $${params.length})`
      );
    }

    const where = conditions.join(" AND ");
    params.push(limit, offset);

    const result = await pool.query(
      `
      SELECT ${PRODUCT_PUBLIC_COLUMNS}
      FROM products
      WHERE ${where}
      ORDER BY created_at DESC
      LIMIT $${params.length - 1} OFFSET $${params.length}
      `,
      params
    );

    res.json({
      items: result.rows,
      limit,
      offset,
      count: result.rows.length,
    });
  })
);

router.get(
  "/:id",
  asyncHandler(async (req, res) => {
    const { id } = req.params;
    if (!/^\d+$/.test(id)) {
      throw new AppError("Некорректный ID продукта", {
        status: 400,
        code: "INVALID_ID",
      });
    }

    const result = await pool.query(
      `
      SELECT ${PRODUCT_PUBLIC_COLUMNS}
      FROM products
      WHERE id = $1
      `,
      [id]
    );

    if (result.rows.length === 0) {
      throw new AppError("Продукт не найден", {
        status: 404,
        code: "PRODUCT_NOT_FOUND",
      });
    }

    res.json(result.rows[0]);
  })
);

router.post(
  "/",
  protectRoute,
  validate(productCreateSchema),
  asyncHandler(async (req, res) => {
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

    const result = await pool.query(
      `
      INSERT INTO products
      (title, price, description, colors, sizes, images, videos, is_visible, sku, model_parameters, temperature_range, category)
      VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12)
      RETURNING ${PRODUCT_PUBLIC_COLUMNS}
      `,
      [
        title,
        price,
        description,
        colors,
        sizes,
        images,
        videos,
        isVisible,
        sku || null,
        modelParameters || null,
        temperatureRange || null,
        category ? String(category) : null,
      ]
    );

    res.status(201).json(result.rows[0]);
  })
);

router.put(
  "/:id",
  protectRoute,
  validate(productUpdateSchema),
  asyncHandler(async (req, res) => {
    const { id } = req.params;
    if (!/^\d+$/.test(id)) {
      throw new AppError("Некорректный ID продукта", {
        status: 400,
        code: "INVALID_ID",
      });
    }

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

    const result = await pool.query(
      `
      UPDATE products
      SET title = $1, price = $2, description = $3, colors = $4, sizes = $5,
          images = $6, videos = $7, is_visible = $8, sku = $9,
          model_parameters = $10, temperature_range = $11,
          category = COALESCE($12, category), updated_at = NOW()
      WHERE id = $13
      RETURNING ${PRODUCT_PUBLIC_COLUMNS}
      `,
      [
        title,
        price,
        description,
        colors,
        sizes,
        images,
        videos,
        isVisible,
        sku || null,
        modelParameters || null,
        temperatureRange || null,
        category ? String(category) : null,
        id,
      ]
    );

    if (result.rows.length === 0) {
      throw new AppError("Продукт не найден", {
        status: 404,
        code: "PRODUCT_NOT_FOUND",
      });
    }

    res.json(result.rows[0]);
  })
);

router.delete(
  "/:id",
  protectRoute,
  asyncHandler(async (req, res) => {
    const { id } = req.params;
    if (!/^\d+$/.test(id)) {
      throw new AppError("Некорректный ID продукта", {
        status: 400,
        code: "INVALID_ID",
      });
    }

    const result = await pool.query(
      "DELETE FROM products WHERE id = $1 RETURNING id, title",
      [id]
    );

    if (result.rows.length === 0) {
      throw new AppError("Продукт не найден", {
        status: 404,
        code: "PRODUCT_NOT_FOUND",
      });
    }

    res.json({ message: "Продукт успешно удалён", product: result.rows[0] });
  })
);

export default router;
