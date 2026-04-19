// ─── server.js

import mongoose from "mongoose";
import app from "./src/app.js";
import connectDB from "./src/config/db.js";
import logger from "./src/utils/logger.js";

const PORT = process.env.PORT || 5000;
const NODE_ENV = process.env.NODE_ENV || "development";

/**
 * Initialize the server
 */
const startServer = async () => {
  // Connect to Database
  await connectDB();

  // Start listening
  const server = app.listen(PORT, () => {
    logger.info(`Server running on port ${PORT} in ${NODE_ENV} mode`);
  });

  /**
   * Graceful shutdown logic
   */
  const shutdown = async (signal) => {
    logger.info(`${signal} received. Closing server...`);
    server.close(async () => {
      try {
        await mongoose.connection.close();
        logger.info("MongoDB connection closed.");
        process.exit(0);
      } catch (err) {
        logger.error(`Error during shutdown: ${err.message}`);
        process.exit(1);
      }
    });
  };

  process.on("SIGINT", () => shutdown("SIGINT"));
  process.on("SIGTERM", () => shutdown("SIGTERM"));
};

// Global Safety Nets
process.on("uncaughtException", (err) => {
  logger.error(`Uncaught Exception: ${err.message}`, err.stack);
  process.exit(1);
});

process.on("unhandledRejection", (reason) => {
  logger.error(`Unhandled Rejection: ${reason}`);
  process.exit(1);
});

startServer();
