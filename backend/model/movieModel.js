const pool = require("../Database/db");

const getAllMovies = async () => {
  const result = await pool.query("SELECT * FROM movies ORDER BY id");
  return result.rows;
};

const getMovieById = async (id) => {
  const result = await pool.query("SELECT * FROM movies WHERE id = $1", [id]);
  return result.rows[0];
};

module.exports = { getAllMovies, getMovieById };