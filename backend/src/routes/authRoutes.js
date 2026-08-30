import express from "express";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import pool from "../config/db.js";
import { protectRoute } from "../middleware/authMiddleware.js";
import { validate } from "../middleware/validate.js";
import { authRateLimiter } from "../middleware/rateLimit.js";
import {
  loginSchema,
  registerSchema,
} from "../validators/authValidators.js";
import { asyncHandler, AppError } from "../utils/errors.js";
import {
  setAuthCookie,
  clearAuthCookie,
} from "../utils/authCookie.js";
import { logger } from "../utils/logger.js";

const router = express.Router();

function requireJwtSecret() {
  const secret = process.env.JWT_SECRET;
  if (!secret) {
    throw new AppError("JWT_SECRET is not configured", {
      status: 500,
      code: "CONFIG_ERROR",
    });
  }
  return secret;
}

function signToken(user) {
  return jwt.sign(
    { id: user.id, email: user.email },
    requireJwtSecret(),
    { expiresIn: "7d" }
  );
}

function publicUser(user) {
  return { id: user.id, email: user.email };
}

router.post(
  "/register",
  authRateLimiter,
  validate(registerSchema),
  asyncHandler(async (req, res) => {
    const { email, password } = req.body;

    const userCheck = await pool.query(
      "SELECT id FROM users WHERE email = $1",
      [email]
    );
    if (userCheck.rows.length > 0) {
      throw new AppError("Пользователь с таким email уже существует", {
        status: 409,
        code: "EMAIL_TAKEN",
      });
    }

    const hashedPassword = await bcrypt.hash(password, 12);
    const result = await pool.query(
      "INSERT INTO users (email, password) VALUES ($1, $2) RETURNING id, email",
      [email, hashedPassword]
    );

    const user = result.rows[0];
    const token = signToken(user);
    setAuthCookie(res, token);

    logger.info("user_registered", {
      requestId: req.requestId,
      userId: user.id,
    });

    res.status(201).json({
      message: "Пользователь успешно зарегистрирован",
      user: publicUser(user),
    });
  })
);

router.post(
  "/login",
  authRateLimiter,
  validate(loginSchema),
  asyncHandler(async (req, res) => {
    const { email, password } = req.body;

    const result = await pool.query(
      "SELECT id, email, password FROM users WHERE email = $1",
      [email]
    );
    const user = result.rows[0];

    // Constant-ish failure message to avoid user enumeration
    const invalid = () =>
      new AppError("Неверный email или пароль", {
        status: 401,
        code: "INVALID_CREDENTIALS",
      });

    if (!user) {
      // Mitigate timing oracle without relying on an invalid hash string
      await bcrypt.hash(password, 10);
      throw invalid();
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      throw invalid();
    }

    const token = signToken(user);
    setAuthCookie(res, token);

    logger.info("user_login", {
      requestId: req.requestId,
      userId: user.id,
    });

    res.status(200).json({
      message: "Успешный вход",
      user: publicUser(user),
    });
  })
);

router.post("/logout", (_req, res) => {
  clearAuthCookie(res);
  res.status(200).json({ message: "Вы вышли из аккаунта" });
});

router.get(
  "/me",
  protectRoute,
  asyncHandler(async (req, res) => {
    const result = await pool.query(
      "SELECT id, email, created_at AS \"createdAt\" FROM users WHERE id = $1",
      [req.user.id]
    );
    if (result.rows.length === 0) {
      throw new AppError("Пользователь не найден", {
        status: 404,
        code: "USER_NOT_FOUND",
      });
    }
    res.status(200).json({ user: result.rows[0] });
  })
);

router.get("/protected", protectRoute, (req, res) => {
  res.status(200).json({
    message: "Доступ разрешён",
    user: req.user,
  });
});

export default router;
