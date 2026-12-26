// ABOUTME: Entry point for the Express API server.
// ABOUTME: Serves API routes and connects to PostgreSQL.

import "dotenv/config";
import express from "express";
import pg from "pg";

const app = express();
const port = parseInt(process.env.PORT || "3001", 10);

const pool = new pg.Pool({
  connectionString: process.env.DATABASE_URL,
});

app.use(express.json());

app.get("/api/health", async (_req, res) => {
  try {
    await pool.query("SELECT 1");
    res.json({ status: "ok", db: "connected" });
  } catch {
    res.status(503).json({ status: "error", db: "disconnected" });
  }
});

app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});
