const express = require("express");
const router = express.Router();
const {
  createNewReview,
  fetchAllReviews,
  fetchReviewsByUser,
  fetchReviewById,
  updateExistingReview,
  deleteExistingReview,
} = require("../controller/reviewController");
const { verifyToken } = require("../middleware/verifyToken");
const upload = require("../middleware/upload");

// Public routes
router.get("/", fetchAllReviews);
router.get("/:reviewId", fetchReviewById);
router.get("/user/:userId", fetchReviewsByUser);

// Protected routes (require authentication)
router.post("/", verifyToken, upload.single("movie_poster"), createNewReview);
router.put("/:reviewId", verifyToken, upload.single("movie_poster"), updateExistingReview);
router.delete("/:reviewId", verifyToken, deleteExistingReview);

module.exports = router;
