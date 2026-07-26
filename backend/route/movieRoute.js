const express = require("express");
const router = express.Router();
const { fetchAllMovies, fetchMovieById } = require("../controller/movieController");

router.get("/", fetchAllMovies);
router.get("/:id", fetchMovieById);

module.exports = router;