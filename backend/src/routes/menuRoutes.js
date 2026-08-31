import express from "express";
import pool from "../config/db.js";
import { asyncHandler } from "../utils/errors.js";

const router = express.Router();

const FALLBACK_MENU = {
  mainMenu: [
    { id: "new", label: "Новинки", type: "category", category: "new" },
    { id: "sale", label: "SALE", type: "category", category: "sale" },
    { id: "clothing", label: "Одежда", type: "category", category: "clothing" },
    { id: "shoes", label: "Обувь", type: "category", category: "shoes" },
    {
      id: "accessories",
      label: "Сумки и аксессуары",
      type: "category",
      category: "accessories",
    },
    { id: "home", label: "Home", type: "category", category: "home" },
  ],
  secondaryMenu: [
    { id: "stories", label: "Истории", href: "/stories" },
    { id: "contacts", label: "Контакты", href: "/contacts" },
    { id: "faq", label: "Покупателям", href: "/faq" },
  ],
};

router.get(
  "/",
  asyncHandler(async (_req, res) => {
    try {
      const result = await pool.query(`
        SELECT DISTINCT category
        FROM products
        WHERE is_visible = TRUE
          AND category IS NOT NULL
          AND BTRIM(category) <> ''
        ORDER BY category
      `);

      if (result.rows.length > 0) {
        const mainMenu = result.rows.map((row) => ({
          id: row.category,
          label: row.category,
          type: "category",
          category: row.category,
        }));
        return res.json({
          mainMenu,
          secondaryMenu: FALLBACK_MENU.secondaryMenu,
        });
      }
    } catch {
      // Fall through to static menu if DB is empty/unavailable for this query
    }

    res.json(FALLBACK_MENU);
  })
);

export default router;
