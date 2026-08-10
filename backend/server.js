const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");

const connectDB = require("./config/db");

const sportRoutes = require("./routes/sportRoutes");
const playerRoutes = require("./routes/playerRoutes");

dotenv.config();

connectDB();

const app = express();


// MIDDLEWARE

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


// ROUTES

app.get("/", (req, res) => {
  res.json({
    message: "AISI Backend API is running",
  });
});

app.use("/api/sports", sportRoutes);

app.use("/api/players", playerRoutes);


// SERVER

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`AISI Backend running on port ${PORT}`);
});