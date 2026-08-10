require("dotenv").config();

const express = require("express");

// Force Node to use Cloudflare and Google public DNS
const dns = require("dns");
dns.setServers(["1.1.1.1", "8.8.8.8"]);

const mongoose = require("mongoose");

const taskRoutes = require("./routes/taskRoutes");

const server = express();

server.use(express.json());

const PORT = process.env.PORT || 3222;
const MONGO_URI = process.env.MONGO_URI;

server.use(taskRoutes);

mongoose
  .connect(MONGO_URI)
  .then(() => {
    console.log("Database connected successfully");
  })
  .catch((error) => {
    console.log("Database connection failed");
    console.log(error.message);
  });

server.listen(PORT, "localhost", () => {
  console.log(`Server is running on port http://localhost:${PORT}`);
});