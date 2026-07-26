require("dotenv").config();

const express = require("express");
const cors = require("cors");
const path = require("path");

const pool = require("./Database/db");
const userRoute = require("./route/userRoute");
const movieRoute = require("./route/movieRoute");
const reviewRoute = require("./route/reviewRoute");

const app = express();

app.use(cors());
app.use(express.json());
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

app.get("/db-config", async (req, res) => {
  try {
    const result = await pool.query("SELECT * FROM users LIMIT 1");
    res.send("The backend is running and connected to database");
  } catch (err) {
    console.error(err.message);
    res.status(500).send("Database connection error");
  }
});

// Routes
app.use("/api", userRoute);
app.use("/api/movies", movieRoute);
app.use("/api/reviews", reviewRoute);

const PORT = process.env.PORT || 5001;

app.listen(PORT, () => {
  console.log(`Server is running ${PORT}`);
});