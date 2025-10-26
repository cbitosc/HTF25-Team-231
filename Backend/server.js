// Import packages
const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");
const dotenv = require("dotenv");
const mongoose = require("mongoose");

dotenv.config();

const app = express();
app.use(cors());
app.use(bodyParser.json());

let reports = []; // Temporary in-memory storage

app.get("/", (req, res) => {
  res.send("🌆 CityEcho Backend Running");
});

// Handle POST from frontend
app.post("/report", (req, res) => {
  const { title, description, location } = req.body;
  if (!title || !description) {
    return res.status(400).json({ message: "Missing required fields" });
  }

  const report = {
    id: Date.now(),
    title,
    description,
    location,
    lat: 17.3850 + Math.random() * 0.05 - 0.025, // random nearby point
    lng: 78.4867 + Math.random() * 0.05 - 0.025,
    timestamp: new Date()
  };

  reports.push(report);
  console.log("✅ New report:", report);
  res.json({ message: "Report saved successfully", report });
});

// Return all reports
app.get("/reports", (req, res) => {
  res.json(reports);
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
