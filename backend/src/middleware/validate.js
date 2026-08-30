import { AppError } from "../utils/errors.js";

/**
 * Validate req.body / req.query / req.params with a Joi schema.
 * @param {import('joi').ObjectSchema} schema
 * @param {'body'|'query'|'params'} source
 */
export function validate(schema, source = "body") {
  return (req, _res, next) => {
    const { error, value } = schema.validate(req[source], {
      abortEarly: false,
      stripUnknown: true,
      convert: true,
    });

    if (error) {
      return next(
        new AppError("Ошибка валидации", {
          status: 400,
          code: "VALIDATION_ERROR",
          details: error.details.map((d) => ({
            path: d.path.join("."),
            message: d.message,
          })),
        })
      );
    }

    req[source] = value;
    next();
  };
}
