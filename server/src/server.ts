import dotenv from "dotenv";
dotenv.config();

import express from "express";
import connectDB from "./config/db";
import authRoutes from "./routes/authRoute";
import cookieParser from "cookie-parser";
import cors from "cors";

const app = express();

// Connect to DB
connectDB();

// Middleware
app.use(express.json());
app.use(cookieParser());
app.use(cors({
  origin: "http://localhost:5173",
  credentials: true,
}));

// Routes
app.use("/api/auth", authRoutes);

// Test route
app.get("/", (req, res) => res.send("API is running..."));

// Start server
const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
