#!/usr/bin/env node
/**
 * Seed demo catalog data.
 * Usage: node scripts/seed.js
 */
import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";
import pkg from "pg";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
dotenv.config({ path: path.join(__dirname, "../.env") });

const { Pool } = pkg;
const pool = new Pool({
  user: process.env.PG_USER,
  host: process.env.PG_HOST,
  database: process.env.PG_DATABASE,
  password: process.env.PG_PASSWORD,
  port: Number(process.env.PG_PORT) || 5432,
  ssl: process.env.PG_SSL === "true" ? { rejectUnauthorized: false } : false,
});

const products = [
  ["Платье Aura", 18900, 22900, "Лёгкое платье из хлопка.", ["#111111", "#C4B5A5"], ["XS", "S", "M", "L"], ["/images/placeholder.jpg"], "clothing", "DRS-AURA-01"],
  ["Куртка Nord", 27900, null, "Утеплённая куртка.", ["#1F2937", "#7C2D12"], ["S", "M", "L", "XL"], ["/images/placeholder.jpg"], "clothing", "JKT-NORD-01"],
  ["Кроссовки Soft Walk", 14900, 16900, "Городские кроссовки.", ["#FFFFFF", "#000000"], ["36", "37", "38", "39", "40", "41"], ["/images/placeholder.jpg"], "shoes", "SH-SOFT-01"],
  ["Сумка Mini Arc", 9900, null, "Компактная сумка через плечо.", ["#78350F", "#111827"], ["ONE"], ["/images/placeholder.jpg"], "accessories", "BAG-ARC-01"],
  ["Плед Home Linen", 7900, null, "Льняной плед для дома.", ["#E7E5E4", "#A8A29E"], ["ONE"], ["/images/placeholder.jpg"], "home", "HM-PLD-01"],
  ["Sale: Топ Daily", 4500, 7900, "Базовый топ.", ["#FFFFFF", "#BE123C"], ["XS", "S", "M"], ["/images/placeholder.jpg"], "sale", "TOP-DLY-01"],
];

const filters = [
  ["clothing", "size", ["XS", "S", "M", "L", "XL"]],
  ["clothing", "color", ["чёрный", "бежевый", "синий"]],
  ["shoes", "size", ["36", "37", "38", "39", "40", "41"]],
  ["accessories", "color", ["коричневый", "чёрный"]],
  ["sale", "size", ["XS", "S", "M"]],
];

async function main() {
  const client = await pool.connect();
  try {
    await client.query("BEGIN");
    await client.query("SET search_path TO shop");

    for (const [title, price, oldPrice, description, colors, sizes, images, category, sku] of products) {
      const existing = await client.query(`SELECT id FROM products WHERE sku = $1`, [sku]);
      if (existing.rows.length > 0) {
        await client.query(
          `UPDATE products SET
            title=$1, price=$2, old_price=$3, description=$4, colors=$5, sizes=$6,
            images=$7, is_visible=TRUE, category=$8, updated_at=NOW()
           WHERE sku=$9`,
          [title, price, oldPrice, description, colors, sizes, images, category, sku]
        );
      } else {
        await client.query(
          `INSERT INTO products (
            title, price, old_price, description, colors, sizes, images, videos,
            is_visible, sku, category
          ) VALUES ($1,$2,$3,$4,$5,$6,$7,'{}',TRUE,$8,$9)`,
          [title, price, oldPrice, description, colors, sizes, images, sku, category]
        );
      }
    }

    for (const [categoryId, type, values] of filters) {
      for (const value of values) {
        const found = await client.query(
          `SELECT id FROM filters WHERE category_id=$1 AND filter_type=$2 AND filter_value=$3`,
          [categoryId, type, value]
        );
        if (found.rows.length === 0) {
          await client.query(
            `INSERT INTO filters (category_id, filter_type, filter_value) VALUES ($1,$2,$3)`,
            [categoryId, type, value]
          );
        }
      }
    }

    await client.query("COMMIT");
    const count = await pool.query(
      `SELECT count(*)::int AS n FROM shop.products WHERE is_visible = TRUE`
    );
    console.log(`Seed complete. Visible products: ${count.rows[0].n}`);
  } catch (err) {
    await client.query("ROLLBACK");
    throw err;
  } finally {
    client.release();
    await pool.end();
  }
}

main().catch((err) => {
  console.error("Seed failed:", err.message);
  process.exit(1);
});
