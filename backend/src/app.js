// ─── src/app.js

import "dotenv/config";
import express from "express";
import helmet from "helmet";
import cors from "cors";
import compression from "compression";
import morgan from "morgan";
import rateLimit from "express-rate-limit";
import mongoose from "mongoose";

import contactRoutes from "./routes/contactRoutes.js";
import errorHandler from "./middlewares/errorHandler.js";

const app = express();

// Security Headers
app.use(helmet());

// Cross-Origin Resource Sharing
app.use(
  cors({
    origin: "*", // Allow all origins during development to prevent Network Error
    credentials: true,
  })
);

// Payload Parsing
app.use(express.json({ limit: "10kb" }));
app.use(express.urlencoded({ extended: true, limit: "10kb" }));

// Gzip Compression
app.use(compression());

// Request Logging
if (process.env.NODE_ENV !== "production") {
  app.use(morgan("dev"));
}

// Global Rate Limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // Limit each IP to 100 requests per windowMs
  standardHeaders: true, // Return rate limit info in the `RateLimit-*` headers
  legacyHeaders: false, // Disable the `X-RateLimit-*` headers
  message: {
    success: false,
    message: "Too many requests from this IP, please try again after 15 minutes",
  },
});
app.use(limiter);

// Health Check Routes
app.get("/", (req, res) => {
  res.status(200).json({ success: true, message: "Neon Portfolio API is running 🚀" });
});

app.get("/api/health", (req, res) => {
  const dbStatus = mongoose.connection.readyState === 1 ? "connected" : "disconnected";
  res.status(200).json({ success: true, status: "ok", database: dbStatus });
});

// Routes
app.use("/api/contact", contactRoutes);

// 404 Handler
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "Route not found",
  });
});

// Centralized Error Handler
app.use(errorHandler);

export default app;
