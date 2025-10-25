import express from "express";
import cors from "cors";
import dotenv from "dotenv";
dotenv.config();

import cookieParser from "cookie-parser";
const FRONTEND_ORIGIN = process.env.FRONTEND_ORIGIN ?? "http://localhost:3000";
const app = express();
app.use(
  cors({
    origin: ["http://localhost:3000"], // Add both frontend ports
    credentials: true,
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
  })
);

app.use(express.json({ limit: "16kb" }));
app.use(express.urlencoded({ extended: true, limit: "16kb" }));
app.use(express.static("public"));
app.use(cookieParser());

// routes
import userRoute from "./routes/user.routes.js";
import projectRoute from "./routes/project.routes.js";
import flagRoute from "./routes/flag.routes.js";
app.use("/api/users", userRoute);
app.use("/api/projects", projectRoute);
app.use("/api/flags", flagRoute);
// routes declaration
// When we write exact name of the function then the function is not exported using default
// when we export using deault we can name the function anything

export { app };
