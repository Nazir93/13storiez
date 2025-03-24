import pool from '../config/db.js';

// Запрос для получения связанных товаров из таблицы "complete_look"
export const getCompleteLookByProductId = async (productId) => {
    const query = `
        SELECT p.id, p.title, p.price, p.colors, p.images
        FROM shop.complete_look cl
        JOIN shop.products p ON cl.related_product_id = p.id
        WHERE cl.main_product_id = $1
    `;
    const { rows } = await pool.query(query, [productId]);
    return rows;
};
