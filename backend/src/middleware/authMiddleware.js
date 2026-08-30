import jwt from "jsonwebtoken";

export const protectRoute = (req, res, next) => {
  const header = req.header("Authorization") || "";
  const token = header.startsWith("Bearer ")
    ? header.slice(7).trim()
    : header.trim();

  if (!token) {
    return res.status(401).json({ error: "Токен не предоставлен!" });
  }

  const secret = process.env.JWT_SECRET;
  if (!secret) {
    console.error("JWT_SECRET is not configured");
    return res.status(500).json({ error: "Ошибка конфигурации сервера" });
  }

  try {
    const decoded = jwt.verify(token, secret);
    req.user = decoded;
    next();
  } catch {
    return res.status(401).json({ error: "Неверный или истёкший токен!" });
  }
};
