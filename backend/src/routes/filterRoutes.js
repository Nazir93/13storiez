import express from "express";
import pool from "../config/db.js";
import { asyncHandler } from "../utils/errors.js";

const router = express.Router();

/** Map Russian / alternate filter type labels to API query keys. */
const FILTER_TYPE_ALIASES = {
  размер: "size",
  size: "size",
  sizes: "size",
  цвет: "color",
  color: "color",
  colours: "color",
  colors: "color",
  цена: "price",
  price: "price",
};

router.get(
  "/:categoryId",
  asyncHandler(async (req, res) => {
    const { categoryId } = req.params;

    const result = await pool.query(
      `SELECT filter_type, filter_value
       FROM filters
       WHERE category_id = $1`,
      [String(categoryId)]
    );

    const groupedFilters = result.rows.reduce((acc, filter) => {
      const raw = String(filter.filter_type || "").trim();
      const key =
        FILTER_TYPE_ALIASES[raw.toLowerCase()] || raw.toLowerCase();
      if (!acc[key]) acc[key] = [];
      if (!acc[key].includes(filter.filter_value)) {
        acc[key].push(filter.filter_value);
      }
      return acc;
    }, {});

    // Always 200 — empty object means "no filters", not an error
    res.status(200).json(groupedFilters);
  })
);

export default router;
