import Joi from "joi";

export const registerSchema = Joi.object({
  email: Joi.string().trim().lowercase().email().max(254).required(),
  password: Joi.string()
    .min(8)
    .max(128)
    .pattern(/[A-Za-z]/)
    .pattern(/[0-9]/)
    .required()
    .messages({
      "string.pattern.base":
        "Пароль должен содержать хотя бы одну букву и одну цифру",
      "string.min": "Пароль должен быть не короче 8 символов",
    }),
});

export const loginSchema = Joi.object({
  email: Joi.string().trim().lowercase().email().max(254).required(),
  password: Joi.string().min(1).max(128).required(),
});
