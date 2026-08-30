import pool from "../config/db.js";

export const getCompleteLookByProductId = async (productId) => {
  const query = `
    SELECT p.id, p.title, p.price, p.colors, p.images
    FROM complete_look cl
    JOIN products p ON cl.related_product_id = p.id
    WHERE cl.main_product_id = $1
      AND p.is_visible = TRUE
  `;
  const { rows } = await pool.query(query, [productId]);
  return rows;
};
