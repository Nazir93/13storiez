import Joi from "joi";

const orderItemSchema = Joi.object({
  productId: Joi.number().integer().positive().required(),
  quantity: Joi.number().integer().min(1).max(50).required(),
  size: Joi.string().trim().max(50).allow("", null),
  color: Joi.string().trim().max(50).allow("", null),
});

export const createOrderSchema = Joi.object({
  customer: Joi.object({
    name: Joi.string().trim().min(2).max(120).required(),
    email: Joi.string().trim().lowercase().email().max(254).required(),
    phone: Joi.string().trim().min(5).max(32).required(),
    address: Joi.string().trim().min(5).max(500).required(),
    city: Joi.string().trim().min(2).max(120).required(),
    comment: Joi.string().trim().max(1000).allow("", null),
  }).required(),
  items: Joi.array().items(orderItemSchema).min(1).max(50).required(),
});

export const orderLookupQuerySchema = Joi.object({
  email: Joi.string().trim().lowercase().email().required(),
});
