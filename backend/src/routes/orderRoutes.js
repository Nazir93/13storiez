import express from "express";
import jwt from "jsonwebtoken";
import pool from "../config/db.js";
import { protectRoute } from "../middleware/authMiddleware.js";
import { validate } from "../middleware/validate.js";
import {
  createOrderSchema,
  orderLookupQuerySchema,
} from "../validators/orderValidators.js";
import { AppError, asyncHandler } from "../utils/errors.js";
import { logger } from "../utils/logger.js";
import { extractToken } from "../utils/authCookie.js";

const router = express.Router();

function optionalUser(req) {
  try {
    const token = extractToken(req);
    if (!token || !process.env.JWT_SECRET) return null;
    return jwt.verify(token, process.env.JWT_SECRET);
  } catch {
    return null;
  }
}

function mapOrder(row, items = []) {
  return {
    id: row.id,
    publicId: row.public_id,
    status: row.status,
    customer: {
      name: row.customer_name,
      email: row.customer_email,
      phone: row.customer_phone,
      address: row.shipping_address,
      city: row.shipping_city,
      comment: row.comment || null,
    },
    currency: row.currency,
    subtotal: Number(row.subtotal),
    total: Number(row.total),
    itemCount: row.item_count,
    createdAt: row.created_at,
    items: items.map((item) => ({
      id: item.id,
      productId: item.product_id,
      title: item.product_title,
      sku: item.product_sku,
      unitPrice: Number(item.unit_price),
      quantity: item.quantity,
      size: item.size,
      color: item.color,
      lineTotal: Number(item.line_total),
      image: item.image,
    })),
  };
}

async function loadOrderItems(db, orderId) {
  const result = await db.query(
    `SELECT id, product_id, product_title, product_sku, unit_price, quantity,
            size, color, line_total, image
     FROM order_items WHERE order_id = $1 ORDER BY id`,
    [orderId]
  );
  return result.rows;
}

router.post(
  "/",
  validate(createOrderSchema),
  asyncHandler(async (req, res) => {
    const { customer, items } = req.body;
    const user = optionalUser(req);

    const productIds = [...new Set(items.map((i) => i.productId))];
    const productsResult = await pool.query(
      `SELECT id, title, price, sku, images, is_visible, sizes, colors
       FROM products
       WHERE id = ANY($1::int[]) AND is_visible = TRUE`,
      [productIds]
    );

    if (productsResult.rows.length !== productIds.length) {
      throw new AppError("Некоторые товары недоступны для заказа", {
        status: 400,
        code: "PRODUCTS_UNAVAILABLE",
      });
    }

    const byId = new Map(productsResult.rows.map((p) => [p.id, p]));
    const lineItems = [];

    for (const item of items) {
      const product = byId.get(item.productId);
      if (!product) {
        throw new AppError(`Товар ${item.productId} недоступен`, {
          status: 400,
          code: "PRODUCT_UNAVAILABLE",
        });
      }

      if (
        item.size &&
        Array.isArray(product.sizes) &&
        product.sizes.length > 0 &&
        !product.sizes.includes(item.size)
      ) {
        throw new AppError(
          `Размер ${item.size} недоступен для «${product.title}»`,
          { status: 400, code: "INVALID_SIZE" }
        );
      }

      const unitPrice = Number(product.price);
      const quantity = item.quantity;
      const lineTotal = Math.round(unitPrice * quantity * 100) / 100;
      const image =
        Array.isArray(product.images) && product.images[0]
          ? product.images[0]
          : null;

      lineItems.push({
        productId: product.id,
        title: product.title,
        sku: product.sku,
        unitPrice,
        quantity,
        size: item.size || null,
        color: item.color || null,
        lineTotal,
        image,
      });
    }

    const subtotal =
      Math.round(
        lineItems.reduce((sum, line) => sum + line.lineTotal, 0) * 100
      ) / 100;
    const total = subtotal;
    const itemCount = lineItems.reduce((sum, line) => sum + line.quantity, 0);

    const client = await pool.connect();
    try {
      await client.query("BEGIN");

      const orderResult = await client.query(
        `INSERT INTO orders (
          user_id, status, customer_name, customer_email, customer_phone,
          shipping_address, shipping_city, comment, subtotal, total, item_count
        ) VALUES ($1,'pending',$2,$3,$4,$5,$6,$7,$8,$9,$10)
        RETURNING *`,
        [
          user?.id || null,
          customer.name,
          customer.email,
          customer.phone,
          customer.address,
          customer.city,
          customer.comment || null,
          subtotal,
          total,
          itemCount,
        ]
      );

      const order = orderResult.rows[0];

      for (const line of lineItems) {
        await client.query(
          `INSERT INTO order_items (
            order_id, product_id, product_title, product_sku, unit_price,
            quantity, size, color, line_total, image
          ) VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10)`,
          [
            order.id,
            line.productId,
            line.title,
            line.sku,
            line.unitPrice,
            line.quantity,
            line.size,
            line.color,
            line.lineTotal,
            line.image,
          ]
        );
      }

      await client.query("COMMIT");

      const savedItems = await loadOrderItems(pool, order.id);
      logger.info("order_created", {
        requestId: req.requestId,
        orderId: order.id,
        publicId: order.public_id,
        userId: user?.id || null,
        total,
      });

      res.status(201).json(mapOrder(order, savedItems));
    } catch (err) {
      await client.query("ROLLBACK");
      throw err;
    } finally {
      client.release();
    }
  })
);

router.get(
  "/me",
  protectRoute,
  asyncHandler(async (req, res) => {
    const result = await pool.query(
      `SELECT * FROM orders WHERE user_id = $1 ORDER BY created_at DESC LIMIT 50`,
      [req.user.id]
    );

    const orders = [];
    for (const row of result.rows) {
      const items = await loadOrderItems(pool, row.id);
      orders.push(mapOrder(row, items));
    }

    res.json({ items: orders });
  })
);

router.get(
  "/:publicId",
  validate(orderLookupQuerySchema, "query"),
  asyncHandler(async (req, res) => {
    const { publicId } = req.params;
    const { email } = req.query;

    if (
      !/^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(
        publicId
      )
    ) {
      throw new AppError("Некорректный идентификатор заказа", {
        status: 400,
        code: "INVALID_ORDER_ID",
      });
    }

    const result = await pool.query(
      `SELECT * FROM orders WHERE public_id = $1 AND lower(customer_email) = lower($2)`,
      [publicId, email]
    );

    if (result.rows.length === 0) {
      const user = optionalUser(req);
      if (user?.id) {
        const owned = await pool.query(
          `SELECT * FROM orders WHERE public_id = $1 AND user_id = $2`,
          [publicId, user.id]
        );
        if (owned.rows.length > 0) {
          const items = await loadOrderItems(pool, owned.rows[0].id);
          return res.json(mapOrder(owned.rows[0], items));
        }
      }

      throw new AppError("Заказ не найден", {
        status: 404,
        code: "ORDER_NOT_FOUND",
      });
    }

    const items = await loadOrderItems(pool, result.rows[0].id);
    res.json(mapOrder(result.rows[0], items));
  })
);

export default router;
