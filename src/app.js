import cors from "cors";
import express from "express";
import rateLimit from "express-rate-limit";
import helmet from "helmet";
import morgan from "morgan";

import taskRoutes from "../src/routes/task-route.js";

const app = express();

/* ===============================
 * Security Middlewares
 * =============================== */

app.use(helmet());
app.use(
  cors({
    origin: "*",
    methods: ["GET", "POST", "PUT", "DELETE"],
  })
);
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100,
  message: "Too many requests, please try again later",
});
app.use(limiter);

/* ===============================
 * Logging
 * =============================== */
app.use(morgan("dev"));

/* ===============================
 * Body Parsers
 * =============================== */
app.use(express.json({ limit: "10kb" }));
app.use(express.urlencoded({ extended: true }));

/* ===============================
 * Routes
 * =============================== */
app.use("/api/tasks", taskRoutes);

/* ===============================
 * 404 Handler
 * =============================== */
app.use((req, res) => {
  res.status(404).json({
    message: "Route not found",
  });
});

/* ===============================
 * Global Error Handler
 * =============================== */
app.use((err, req, res, next) => {
  console.error(err);

  res.status(err.status || 500).json({
    message: err.message || "Internal Server Error",
  });
});

export default app;
