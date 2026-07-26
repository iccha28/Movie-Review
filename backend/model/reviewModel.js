const pool = require("../Database/db");

// Create review
const createReview = async (userId, movieName, reviewTitle, reviewContent, rating, moviePoster = null) => {
  const result = await pool.query(
    "INSERT INTO reviews (user_id, movie_name, review_title, review_content, rating, movie_poster) VALUES ($1, $2, $3, $4, $5, $6) RETURNING *",
    [userId, movieName, reviewTitle, reviewContent, rating, moviePoster]
  );
  return result.rows[0];
};

// Get all reviews with user details
const getAllReviews = async () => {
  const result = await pool.query(
    `SELECT r.*, u.name, u.id as user_id
     FROM reviews r 
     JOIN users u ON r.user_id = u.id 
     ORDER BY r.created_at DESC`
  );
  return result.rows;
};

// Get reviews by user ID
const getReviewsByUserId = async (userId) => {
  const result = await pool.query(
    `SELECT r.*, u.name, u.id as user_id
     FROM reviews r 
     JOIN users u ON r.user_id = u.id 
     WHERE r.user_id = $1 
     ORDER BY r.created_at DESC`,
    [userId]
  );
  return result.rows;
};

// Get review by ID
const getReviewById = async (reviewId) => {
  const result = await pool.query(
    `SELECT r.*, u.name, u.id as user_id
     FROM reviews r 
     JOIN users u ON r.user_id = u.id 
     WHERE r.id = $1`,
    [reviewId]
  );
  return result.rows[0];
};

// Update review
const updateReview = async (reviewId, movieName, reviewTitle, reviewContent, rating, moviePoster = null) => {
  let query;
  let params;

  if (moviePoster) {
    query = "UPDATE reviews SET movie_name = $1, review_title = $2, review_content = $3, rating = $4, movie_poster = $5, updated_at = CURRENT_TIMESTAMP WHERE id = $6 RETURNING *";
    params = [movieName, reviewTitle, reviewContent, rating, moviePoster, reviewId];
  } else {
    query = "UPDATE reviews SET movie_name = $1, review_title = $2, review_content = $3, rating = $4, updated_at = CURRENT_TIMESTAMP WHERE id = $5 RETURNING *";
    params = [movieName, reviewTitle, reviewContent, rating, reviewId];
  }

  const result = await pool.query(query, params);
  return result.rows[0];
};

// Delete review
const deleteReview = async (reviewId) => {
  const result = await pool.query(
    "DELETE FROM reviews WHERE id = $1 RETURNING *",
    [reviewId]
  );
  return result.rows[0];
};

module.exports = {
  createReview,
  getAllReviews,
  getReviewsByUserId,
  getReviewById,
  updateReview,
  deleteReview,
};

