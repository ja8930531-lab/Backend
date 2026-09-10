require("dotenv").config();

const express = require("express");
const cors = require("cors");

// Force Node to use Cloudflare and Google public DNS
const dns = require("dns");
dns.setServers(["1.1.1.1", "8.8.8.8"]);

const mongoose = require("mongoose");
const cookieParser = require("cookie-parser");

const taskRoutes = require("./routes/taskRoutes");
const authRoutes = require("./routes/authRoutes");

const app = express();


// ========================================
// MIDDLEWARE
// ========================================

app.use(
  cors({
    origin: "https://task-manager-frontend-codetrain.vercel.app",
    credentials: true,
  })
);

app.use(express.json());
app.use(cookieParser());


// ========================================
// SERVER CONFIGURATION
// ========================================

const PORT = process.env.PORT || 3222;
const MONGO_URI = process.env.MONGO_URI;


// ========================================
// ROUTES
// ========================================

app.use(taskRoutes);
app.use(authRoutes);


// ========================================
// DATABASE CONNECTION
// ========================================

mongoose
  .connect(MONGO_URI)
  .then(() => {
    console.log("Database connected successfully");
  })
  .catch((error) => {
    console.log("Database connection failed");
    console.log(error.message);
  });


// ========================================
// SERVER
// ========================================

app.listen(PORT, "0.0.0.0", () => {
  console.log(
    `Server is running on http://localhost:${PORT}`
  );
});