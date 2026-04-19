// ─── src/middlewares/errorHandler.js

import logger from "../utils/logger.js";

/**
 * Centralized error handling middleware.
 */
// eslint-disable-next-line no-unused-vars
const errorHandler = (err, req, res, next) => {
  const statusCode = err.status || err.statusCode || 500;
  
  const response = {
    success: false,
    message: err.message || "Internal Server Error",
    ...(process.env.NODE_ENV !== "production" && { stack: err.stack }),
  };

  // Log error for internal monitoring
  if (statusCode === 500) {
    logger.error(`[Unhandled Error] ${err.message}`, err.stack);
  } else {
    logger.warn(`[Client Error] ${statusCode} - ${err.message}`);
  }

  res.status(statusCode).json(response);
};

export default errorHandler;
