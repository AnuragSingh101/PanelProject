require("dotenv").config();

const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");
const sshRoutes = require("./routes/ssh.routes");

const app = express();

connectDB();

app.use(cors());
app.use(express.json());

app.use("/api/ssh", sshRoutes);

app.get("/health", (req, res) => {
  res.json({ status: "Backend is running" });
});

module.exports = app;
