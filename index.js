require("dotenv").config();

const express = require("express");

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

app.use(express.json());
app.use(cookieParser());


const PORT = process.env.PORT || 3222;
const MONGO_URI = process.env.MONGO_URI;
process.env.JWT_SECRET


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

  //====================================
  // SERVER
  //====================================
  
app.listen(PORT, "localhost", () => {
  console.log(`Server is running on port http://localhost:${PORT}`);
});