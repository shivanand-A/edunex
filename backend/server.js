const express = require("express");
const cors = require("cors");
const path = require("path");
const mongoose = require("mongoose");
require("dotenv").config();

const connectDatabase = require("./config/database");
const authRoutes = require("./routes/authRoutes");

const app = express();

app.use(cors());
app.use(express.json({ limit: "20kb" }));
app.use(express.static(path.join(__dirname, "public")));

app.use("/api/auth", authRoutes);

app.get("/api/health", (req, res) => {
  const databaseConnected = mongoose.connection.readyState === 1;
  res.json({
    success: true,
    server: "connected",
    database: databaseConnected ? "connected" : "disconnected"
  });
});

const PORT = process.env.PORT || 5000;
const server = app.listen(PORT, () => {
  console.log("EduNex server running at http://localhost:" + PORT);
});

connectDatabase();

mongoose.connection.on("disconnected", () => {
  console.warn("MongoDB disconnected.");
});

mongoose.connection.on("error", (error) => {
  console.error("MongoDB connection error (" + error.name + ").");
});

async function shutDown() {
  server.close();
  await mongoose.disconnect();
  process.exit(0);
}

process.once("SIGINT", shutDown);
process.once("SIGTERM", shutDown);
