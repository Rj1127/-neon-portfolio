// ─── src/config/db.js

import mongoose from "mongoose";
import logger from "../utils/logger.js";

/**
 * Connects to MongoDB with an infinite retry logic.
 * Retries every 5 seconds on failure.
 */
const connectDB = async () => {
  const mongoUri = process.env.MONGO_URI;

  if (!mongoUri) {
    logger.error("MONGO_URI is not defined in environment variables.");
    // We don't exit, but we also can't connect. 
    // The loop will eventually retry if the env var is somehow updated (unlikely without restart)
    // but follows the "no process.exit()" constraint.
  }

  while (true) {
    try {
      const conn = await mongoose.connect(mongoUri);
      logger.info(`MongoDB connected: ${conn.connection.host}`);
      break; // Exit loop on success
    } catch (error) {
      logger.error(`MongoDB connection failed: ${error.message}. Retrying in 5 seconds...`);
      await new Promise((resolve) => setTimeout(resolve, 5000));
    }
  }
};

export default connectDB;
