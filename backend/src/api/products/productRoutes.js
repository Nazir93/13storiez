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

function orderByClause(sort) {
  switch (sort) {
    case "price-asc":
      return "price ASC NULLS LAST, created_at DESC";
    case "price-desc":
      return "price DESC NULLS LAST, created_at DESC";
    default:
      return "created_at DESC";
  }
}

router.get(
  "/",
  validate(productListQuerySchema, "query"),
  asyncHandler(async (req, res) => {
    const {
      category,
      categoryId,
      size,
      color,
      price,
      q,
      sort,
      limit,
      offset,
    } = req.query;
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
    const orderBy = orderByClause(sort);

    const countResult = await pool.query(
      `SELECT COUNT(*)::int AS total FROM products WHERE ${where}`,
      params
    );
    const total = countResult.rows[0]?.total ?? 0;

    const listParams = [...params, limit, offset];
    const result = await pool.query(
      `
      SELECT ${PRODUCT_PUBLIC_COLUMNS}
      FROM products
      WHERE ${where}
      ORDER BY ${orderBy}
      LIMIT $${listParams.length - 1} OFFSET $${listParams.length}
      `,
      listParams
    );

    res.json({
      items: result.rows,
      limit,
      offset,
      count: result.rows.length,
      total,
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
      WHERE id = $1 AND is_visible = TRUE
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
      oldPrice,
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
      (title, price, old_price, description, colors, sizes, images, videos, is_visible, sku, model_parameters, temperature_range, category)
      VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13)
      RETURNING ${PRODUCT_PUBLIC_COLUMNS}
      `,
      [
        title,
        price,
        oldPrice ?? null,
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
      oldPrice,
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
      SET title = $1, price = $2, old_price = $3, description = $4, colors = $5, sizes = $6,
          images = $7, videos = $8, is_visible = $9, sku = $10,
          model_parameters = $11, temperature_range = $12,
          category = COALESCE($13, category), updated_at = NOW()
      WHERE id = $14
      RETURNING ${PRODUCT_PUBLIC_COLUMNS}
      `,
      [
        title,
        price,
        oldPrice ?? null,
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
