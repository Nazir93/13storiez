import express from "express";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import pool from "../config/db.js";
import { protectRoute } from "../middleware/authMiddleware.js";

const router = express.Router();

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MIN_PASSWORD_LENGTH = 8;

function requireJwtSecret() {
  const secret = process.env.JWT_SECRET;
  if (!secret) {
    throw new Error("JWT_SECRET is not configured");
  }
  return secret;
}

function normalizeEmail(email) {
  return String(email).trim().toLowerCase();
}

function validateCredentials(email, password) {
  if (!email || !password) {
    return "Email и пароль обязательны!";
  }
  if (!EMAIL_RE.test(email)) {
    return "Некорректный формат email!";
  }
  if (String(password).length < MIN_PASSWORD_LENGTH) {
    return `Пароль должен быть не короче ${MIN_PASSWORD_LENGTH} символов!`;
  }
  return null;
}

function signToken(user) {
  return jwt.sign(
    { id: user.id, email: user.email },
    requireJwtSecret(),
    { expiresIn: "7d" }
  );
}

router.post("/register", async (req, res) => {
  const email = normalizeEmail(req.body.email || "");
  const { password } = req.body;

  const validationError = validateCredentials(email, password);
  if (validationError) {
    return res.status(400).json({ error: validationError });
  }

  try {
    const userCheck = await pool.query(
      "SELECT id FROM users WHERE email = $1",
      [email]
    );
    if (userCheck.rows.length > 0) {
      return res
        .status(400)
        .json({ error: "Пользователь с таким email уже существует!" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const result = await pool.query(
      "INSERT INTO users (email, password) VALUES ($1, $2) RETURNING id, email",
      [email, hashedPassword]
    );

    const user = result.rows[0];
    const token = signToken(user);

    res.status(201).json({
      message: "Пользователь успешно зарегистрирован!",
      token,
      user: { id: user.id, email: user.email },
    });
  } catch (error) {
    console.error("Ошибка при регистрации:", error);
    res.status(500).json({ error: "Ошибка сервера. Попробуйте позже." });
  }
});

router.post("/login", async (req, res) => {
  const email = normalizeEmail(req.body.email || "");
  const { password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ error: "Email и пароль обязательны!" });
  }

  try {
    const result = await pool.query(
      "SELECT id, email, password FROM users WHERE email = $1",
      [email]
    );
    const user = result.rows[0];

    if (!user) {
      return res.status(401).json({ error: "Неверный email или пароль!" });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ error: "Неверный email или пароль!" });
    }

    const token = signToken(user);

    res.status(200).json({
      message: "Успешный вход!",
      token,
      user: { id: user.id, email: user.email },
    });
  } catch (error) {
    console.error("Ошибка при входе:", error);
    res.status(500).json({ error: "Ошибка сервера. Попробуйте позже." });
  }
});

router.get("/protected", protectRoute, (req, res) => {
  res.status(200).json({
    message: "Вы успешно получили доступ к защищённому маршруту!",
    user: req.user,
  });
});

export default router;
