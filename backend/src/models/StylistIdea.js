// models/StylistIdea.js
import pool from '../config/db.js';

// Получение всех идей для конкретного товара
export const getStylistIdeasByProductId = async (productId) => {
  const query = `
    SELECT id, product_id, image, title, price, colors
    FROM stylist_ideas
    WHERE product_id = $1
  `;
  const { rows } = await pool.query(query, [productId]);
  return rows;
};

// Создание новой идеи стилиста
export const createStylistIdea = async (productId, image, title, price, colors) => {
  const query = `
    INSERT INTO stylist_ideas (product_id, image, title, price, colors)
    VALUES ($1, $2, $3, $4, $5)
    RETURNING id, product_id, image, title, price, colors
  `;
  const { rows } = await pool.query(query, [productId, image, title, price, colors]);
  return rows[0];
};
