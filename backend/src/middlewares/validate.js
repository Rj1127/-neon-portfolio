// ─── src/middlewares/validate.js

/**
 * Middleware factory for Joi schema validation.
 * @param {Object} schema - Joi schema to validate against.
 * @returns {Function} Express middleware.
 */
export const validate = (schema) => (req, res, next) => {
  const { error, value } = schema.validate(req.body, {
    abortEarly: false,
    stripUnknown: true,
  });

  if (error) {
    const errorMessage = error.details
      .map((detail) => detail.message)
      .join(", ");
    const validationError = new Error(errorMessage);
    validationError.status = 400;
    return next(validationError);
  }

  // Replace req.body with validated and stripped value
  req.body = value;
  next();
};

export default validate;
