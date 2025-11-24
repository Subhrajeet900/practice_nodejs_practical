import express from "express";
import cookieParser from "cookie-parser";
import cors from "cors";
import dotenv from "dotenv";
dotenv.config();

import authRoutes from "./routes/authRoutes.js";
import userRoutes from "./routes/userRoutes.js";
import errorHandler from "./middlewares/errorHandler.js";

const app = express();

// ----- Global Middlewares -----
app.use(express.json());
app.use(cookieParser());

// CORS setup (for frontend + cookies)
app.use(
    cors({
        origin: process.env.CLIENT_URL || "http://localhost:3000",
        credentials: true, // allow cookies to be sent
    })
);

// (Optional) Simple health check route
app.get("/api/health", (req, res) => {
    res.json({ status: "OK" });
});

// ----- Routes -----
app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes);

// ----- Error handler (last middleware) -----
app.use(errorHandler);

export default app;
