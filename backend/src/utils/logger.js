// ─── src/utils/logger.js

/**
 * Environment-aware logger utility.
 * In production, logs structured JSON for better observability.
 * In development, uses simple console logging.
 */

const isProduction = process.env.NODE_ENV === "production";

const formatMessage = (level, message) => {
  const timestamp = new Date().toISOString();
  if (isProduction) {
    return JSON.stringify({
      level,
      message,
      timestamp,
    });
  }
  return `[${timestamp}] ${level.toUpperCase()}: ${message}`;
};

export const logger = {
  info: (message) => {
    console.log(formatMessage("info", message));
  },
  warn: (message) => {
    console.warn(formatMessage("warn", message));
  },
  error: (message, stack = null) => {
    const logObj = isProduction
      ? JSON.stringify({
          level: "error",
          message,
          timestamp: new Date().toISOString(),
          ...(stack && { stack }),
        })
      : formatMessage("error", `${message}${stack ? `\nStack: ${stack}` : ""}`);

    console.error(logObj);
  },
};

export default logger;
