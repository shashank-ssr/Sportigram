const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");

const connectDB = require("./config/db");

// =========================
// ROUTES
// =========================
const sportRoutes = require("./routes/sportRoutes");
const playerRoutes = require("./routes/playerRoutes");
const teamRoutes = require("./routes/teamRoutes");
const competitionRoutes = require("./routes/competitionRoutes");
const academyRoutes = require("./routes/academyRoutes");
const achievementRoutes = require("./routes/achievementRoutes");
const historyRoutes = require("./routes/historyRoutes");
const recordRoutes = require("./routes/recordRoutes");

dotenv.config();

const app = express();

// =========================
// DATABASE
// =========================
connectDB();

// =========================
// MIDDLEWARE
// =========================
app.use(
  cors({
    origin: [
      "http://localhost:5173",
      "http://localhost:5174",
    ],
    credentials: true,
  })
);

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// =========================
// ROOT
// =========================
app.get("/", (req, res) => {
  res.json({
    message: "AISI Backend API is running",
  });
});

// =========================
// API ROUTES
// =========================
app.use("/api/sports", sportRoutes);
app.use("/api/players", playerRoutes);
app.use("/api/teams", teamRoutes);
app.use("/api/competitions", competitionRoutes);
app.use("/api/academies", academyRoutes);
app.use("/api/achievements", achievementRoutes);
app.use("/api/history", historyRoutes);
app.use("/api/records", recordRoutes);

// =========================
// 404
// =========================
app.use((req, res) => {
  console.log("404 ROUTE:", req.method, req.originalUrl);

  res.status(404).json({
    message: "API route not found",
    method: req.method,
    path: req.originalUrl,
  });
});

// =========================
// ERROR HANDLER
// =========================
app.use((err, req, res, next) => {
  console.error("SERVER ERROR:", err);

  res.status(500).json({
    message: "Internal server error",
    error: err.message,
  });
});

// =========================
// SERVER
// =========================
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`AISI Backend running on port ${PORT}`);
});