import express from "express";
import mongoose from "mongoose";
import cors from "cors";

import userRoute from "./routes/userRoute.js";
import appointmentRoute from "./routes/appointmentRoute.js";

const app = express();

// ✅ Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ✅ MongoDB Connection (FIXED)
const mongoURI = "mongodb://127.0.0.1:27017/loksehat";

const connectDB = async () => {
  try {
    await mongoose.connect(mongoURI);
    console.log("✅ MongoDB connected");
  } catch (err) {
    console.error("❌ MongoDB connection failed:", err);
    process.exit(1); // 🔥 stop server if DB fails
  }
};

// ✅ Routes
app.use("/api/users", userRoute);
app.use("/api/appointments", appointmentRoute);

// ✅ Test Route
app.get("/", (req, res) => {
  res.send("✅ API is running...");
});

// ✅ Start Server ONLY after DB connects
const PORT = 5000;

connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`🚀 Server running at http://localhost:${PORT}`);
  });
});