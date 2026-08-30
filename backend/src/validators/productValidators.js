import Joi from "joi";

const stringArray = Joi.array().items(Joi.string().trim().max(100)).max(50);

export const productCreateSchema = Joi.object({
  title: Joi.string().trim().min(1).max(200).required(),
  price: Joi.number().positive().precision(2).required(),
  description: Joi.string().trim().min(1).max(10000).required(),
  colors: stringArray.default([]),
  sizes: stringArray.default([]),
  images: stringArray.default([]),
  videos: stringArray.default([]),
  isVisible: Joi.boolean().default(false),
  sku: Joi.string().trim().max(100).allow(null, ""),
  modelParameters: Joi.string().trim().max(500).allow(null, ""),
  temperatureRange: Joi.string().trim().max(100).allow(null, ""),
  category: Joi.alternatives()
    .try(Joi.string().trim().max(100), Joi.number())
    .allow(null, ""),
});

export const productUpdateSchema = productCreateSchema;

export const productListQuerySchema = Joi.object({
  category: Joi.alternatives()
    .try(Joi.string().trim(), Joi.number())
    .optional(),
  categoryId: Joi.alternatives()
    .try(Joi.string().trim(), Joi.number())
    .optional(),
  size: Joi.string().trim().max(50).optional(),
  color: Joi.string().trim().max(50).optional(),
  price: Joi.string()
    .pattern(/^\d+(\.\d+)?-\d+(\.\d+)?$/)
    .optional(),
  q: Joi.string().trim().min(1).max(100).optional(),
  limit: Joi.number().integer().min(1).max(100).default(48),
  offset: Joi.number().integer().min(0).default(0),
});

export const stylistIdeaCreateSchema = Joi.object({
  productId: Joi.number().integer().positive().required(),
  image: Joi.string().trim().uri({ allowRelative: true }).max(2000).required(),
  title: Joi.string().trim().min(1).max(200).required(),
  price: Joi.alternatives()
    .try(Joi.string().trim().max(50), Joi.number().positive())
    .required(),
  colors: stringArray.default([]),
});
