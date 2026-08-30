import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import userRoutes from "./routes/authRoutes.js";
import productRoutes from "./api/products/productRoutes.js";
import completeLookRoutes from "./routes/completeLookRoutes.js";
import menuRoutes from "./routes/menuRoutes.js";
import filterRoutes from "./routes/filterRoutes.js";
import pool from "./config/db.js";
import stylistIdeaRoutes from "./routes/stylistIdeaRoutes.js";

dotenv.config();

if (!process.env.JWT_SECRET) {
  console.error("FATAL: JWT_SECRET is not set. Refusing to start.");
  process.exit(1);
}

const app = express();

(async () => {
  try {
    const client = await pool.connect();
    client.release();
    console.log("Подключение к PostgreSQL успешно установлено");
  } catch (err) {
    console.error("Ошибка подключения к PostgreSQL:", err);
    process.exit(1);
  }
})();

const allowedOrigins = (process.env.CORS_ORIGIN || "http://localhost:3000")
  .split(",")
  .map((origin) => origin.trim())
  .filter(Boolean);

app.use(
  cors({
    origin(origin, callback) {
      // Allow non-browser / same-origin requests without Origin header
      if (!origin || allowedOrigins.includes(origin) || allowedOrigins.includes("*")) {
        return callback(null, true);
      }
      return callback(new Error(`CORS blocked for origin: ${origin}`));
    },
    credentials: true,
  })
);
app.use(express.json({ limit: "1mb" }));

app.get("/api/health", async (_req, res) => {
  try {
    await pool.query("SELECT 1");
    res.json({ status: "ok", db: "up" });
  } catch {
    res.status(503).json({ status: "degraded", db: "down" });
  }
});

app.use("/api/auth", userRoutes);
app.use("/api/products", productRoutes);
app.use("/api/products", completeLookRoutes);
app.use("/api/menu", menuRoutes);
app.use("/api/filters", filterRoutes);
app.use("/api/stylist-ideas", stylistIdeaRoutes);

app.use((_req, res) => {
  res.status(404).json({ message: "Маршрут не найден" });
});

app.use((err, _req, res, _next) => {
  console.error(err.stack || err);
  if (err.message?.startsWith("CORS blocked")) {
    return res.status(403).json({ message: err.message });
  }
  res.status(500).json({ message: "Внутренняя ошибка сервера" });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Сервер запущен на порту ${PORT}`);
});
