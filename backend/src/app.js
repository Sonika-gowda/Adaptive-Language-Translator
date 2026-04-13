import express from "express";
import cors from "cors";
import translateRoutes from "./routes/translateRoutes.js";

const app = express();

app.use(
  cors({
    origin: process.env.FRONTEND_URL || "http://localhost:5173"
  })
);
app.use(express.json());

app.get("/health", (_req, res) => {
  res.status(200).json({ status: "ok" });
});

app.use("/", translateRoutes);

app.use((err, _req, res, _next) => {
  const statusCode =
    err.message?.includes("Unsupported strategy type") ||
    err.message?.includes("requires a valid") ||
    err.message?.includes("are required")
      ? 400
      : 500;

  res.status(statusCode).json({
    message: err.message || "Internal Server Error"
  });
});

export default app;
