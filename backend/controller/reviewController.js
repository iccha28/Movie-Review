const {
  createReview,
  getAllReviews,
  getReviewsByUserId,
  getReviewById,
  updateReview,
  deleteReview,
} = require("../model/reviewModel");

// Create review
const createNewReview = async (req, res) => {
  try {
    const { movieName, reviewTitle, reviewContent, rating } = req.body;
    const userId = req.user.id; // From auth middleware
    const moviePoster = req.file ? `/uploads/${req.file.filename}` : null;

    if (!movieName || !reviewTitle || !reviewContent || !rating) {
      return res.status(400).json({
        error: "All fields (movieName, reviewTitle, reviewContent, rating) are required",
      });
    }

    if (rating < 1 || rating > 5) {
      return res.status(400).json({
        error: "Rating must be between 1 and 5",
      });
    }

    const review = await createReview(userId, movieName, reviewTitle, reviewContent, rating, moviePoster);

    res.status(201).json({
      message: "Review created successfully",
      review,
    });
  } catch (err) {
    console.error("CREATE REVIEW ERROR:", err);
    res.status(500).json({
      error: err.message,
    });
  }
};

// Get all reviews
const fetchAllReviews = async (req, res) => {
  try {
    const reviews = await getAllReviews();
    res.json(reviews);
  } catch (err) {
    console.error("FETCH REVIEWS ERROR:", err);
    res.status(500).json({ error: "Server error" });
  }
};

// Get reviews by user ID
const fetchReviewsByUser = async (req, res) => {
  try {
    const { userId } = req.params;
    const reviews = await getReviewsByUserId(userId);
    res.json(reviews);
  } catch (err) {
    console.error("FETCH REVIEWS BY USER ERROR:", err);
    res.status(500).json({ error: "Server error" });
  }
};

// Get review by ID
const fetchReviewById = async (req, res) => {
  try {
    const { reviewId } = req.params;
    const review = await getReviewById(reviewId);

    if (!review) {
      return res.status(404).json({ error: "Review not found" });
    }

    res.json(review);
  } catch (err) {
    console.error("FETCH REVIEW BY ID ERROR:", err);
    res.status(500).json({ error: "Server error" });
  }
};

// Update review
const updateExistingReview = async (req, res) => {
  try {
    const { reviewId } = req.params;
    const { movieName, reviewTitle, reviewContent, rating } = req.body;
    const userId = req.user.id;

    // Check if review exists and belongs to user
    const review = await getReviewById(reviewId);
    if (!review) {
      return res.status(404).json({ error: "Review not found" });
    }

    if (review.user_id !== userId && req.user.role !== "admin") {
      return res.status(403).json({
        error: "You can only edit your own reviews",
      });
    }

    if (!movieName || !reviewTitle || !reviewContent || !rating) {
      return res.status(400).json({
        error: "All fields (movieName, reviewTitle, reviewContent, rating) are required",
      });
    }

    if (rating < 1 || rating > 5) {
      return res.status(400).json({
        error: "Rating must be between 1 and 5",
      });
    }

    const moviePoster = req.file ? `/uploads/${req.file.filename}` : null;
    const updatedReview = await updateReview(reviewId, movieName, reviewTitle, reviewContent, rating, moviePoster);

    res.json({
      message: "Review updated successfully",
      review: updatedReview,
    });
  } catch (err) {
    console.error("UPDATE REVIEW ERROR:", err);
    res.status(500).json({
      error: err.message,
    });
  }
};

// Delete review
const deleteExistingReview = async (req, res) => {
  try {
    const { reviewId } = req.params;
    const userId = req.user.id;

    // Check if review exists and belongs to user
    const review = await getReviewById(reviewId);
    if (!review) {
      return res.status(404).json({ error: "Review not found" });
    }

    if (review.user_id !== userId && req.user.role !== "admin") {
      return res.status(403).json({
        error: "You can only delete your own reviews",
      });
    }

    const deletedReview = await deleteReview(reviewId);

    res.json({
      message: "Review deleted successfully",
      review: deletedReview,
    });
  } catch (err) {
    console.error("DELETE REVIEW ERROR:", err);
    res.status(500).json({
      error: err.message,
    });
  }
};

module.exports = {
  createNewReview,
  fetchAllReviews,
  fetchReviewsByUser,
  fetchReviewById,
  updateExistingReview,
  deleteExistingReview,
};
