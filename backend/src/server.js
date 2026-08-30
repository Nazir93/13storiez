import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import dotenv from "dotenv";
import helmet from "helmet";
import userRoutes from "./routes/authRoutes.js";
import productRoutes from "./api/products/productRoutes.js";
import completeLookRoutes from "./routes/completeLookRoutes.js";
import menuRoutes from "./routes/menuRoutes.js";
import filterRoutes from "./routes/filterRoutes.js";
import pool from "./config/db.js";
import stylistIdeaRoutes from "./routes/stylistIdeaRoutes.js";
import { requestId } from "./middleware/requestId.js";
import { apiRateLimiter } from "./middleware/rateLimit.js";
import { AppError } from "./utils/errors.js";
import { logger } from "./utils/logger.js";

dotenv.config();

if (!process.env.JWT_SECRET) {
  console.error("FATAL: JWT_SECRET is not set. Refusing to start.");
  process.exit(1);
}

const app = express();
const isProd = process.env.NODE_ENV === "production";

// Needed for express-rate-limit / secure cookies behind reverse proxies
app.set("trust proxy", Number(process.env.TRUST_PROXY_HOPS) || 1);

(async () => {
  try {
    const client = await pool.connect();
    client.release();
    logger.info("postgres_connected");
  } catch (err) {
    logger.error("postgres_connection_failed", { error: String(err) });
    process.exit(1);
  }
})();

const allowedOrigins = (process.env.CORS_ORIGIN || "http://localhost:3000")
  .split(",")
  .map((origin) => origin.trim())
  .filter(Boolean);

app.disable("x-powered-by");
app.use(requestId);
app.use(
  helmet({
    crossOriginResourcePolicy: { policy: "cross-origin" },
  })
);
app.use(
  cors({
    origin(origin, callback) {
      if (
        !origin ||
        allowedOrigins.includes(origin) ||
        allowedOrigins.includes("*")
      ) {
        return callback(null, true);
      }
      return callback(new AppError(`CORS blocked for origin: ${origin}`, {
        status: 403,
        code: "CORS_BLOCKED",
      }));
    },
    credentials: true,
  })
);
app.use(express.json({ limit: "1mb" }));
app.use(cookieParser());
app.use("/api", apiRateLimiter);

app.get("/api/health", async (req, res) => {
  const started = Date.now();
  let db = "up";
  try {
    await pool.query("SELECT 1");
  } catch {
    db = "down";
  }

  const status = db === "up" ? "ok" : "degraded";
  const payload = {
    status,
    db,
    uptimeSec: Math.floor(process.uptime()),
    version: process.env.APP_VERSION || "1.0.0",
    env: isProd ? "production" : "development",
    latencyMs: Date.now() - started,
    requestId: req.requestId,
  };

  res.status(db === "up" ? 200 : 503).json(payload);
});

app.use("/api/auth", userRoutes);
app.use("/api/products", productRoutes);
app.use("/api/products", completeLookRoutes);
app.use("/api/menu", menuRoutes);
app.use("/api/filters", filterRoutes);
app.use("/api/stylist-ideas", stylistIdeaRoutes);

app.use((req, res) => {
  res.status(404).json({
    error: "Маршрут не найден",
    code: "NOT_FOUND",
    requestId: req.requestId,
  });
});

app.use((err, req, res, _next) => {
  const status = err.status || 500;
  const code = err.code || "INTERNAL_ERROR";
  const message =
    status >= 500 && isProd
      ? "Внутренняя ошибка сервера"
      : err.message || "Внутренняя ошибка сервера";

  logger.error("request_error", {
    requestId: req.requestId,
    status,
    code,
    path: req.path,
    method: req.method,
    error: err.message,
  });

  res.status(status).json({
    error: message,
    code,
    details: err.details,
    requestId: req.requestId,
  });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  logger.info("server_started", { port: Number(PORT), env: process.env.NODE_ENV || "development" });
});
