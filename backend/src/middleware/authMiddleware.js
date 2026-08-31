import jwt from "jsonwebtoken";
import { AppError } from "../utils/errors.js";
import { extractToken } from "../utils/authCookie.js";

export const protectRoute = (req, _res, next) => {
  const token = extractToken(req);

  if (!token) {
    return next(
      new AppError("Требуется авторизация", {
        status: 401,
        code: "UNAUTHORIZED",
      })
    );
  }

  const secret = process.env.JWT_SECRET;
  if (!secret) {
    return next(
      new AppError("Ошибка конфигурации сервера", {
        status: 500,
        code: "CONFIG_ERROR",
      })
    );
  }

  try {
    req.user = jwt.verify(token, secret);
    next();
  } catch {
    return next(
      new AppError("Неверный или истёкший токен", {
        status: 401,
        code: "INVALID_TOKEN",
      })
    );
  }
};
