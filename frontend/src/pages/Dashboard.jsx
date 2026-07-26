import { useState, useEffect } from "react";
import { useAuth } from "../context/useAuth";
import { useNavigate } from "react-router-dom";
import ReviewCard from "../components/ReviewCard";
import { get } from "../api/apiClient";
import { FiPlus } from "react-icons/fi";
import "./Dashboard.css";

const Dashboard = () => {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    fetchReviews();
  }, []);

  const fetchReviews = async () => {
    try {
      setLoading(true);
      const data = await get("/api/reviews");
      setReviews(data);
      setError(null);
    } catch (err) {
      setError(err.message);
      console.error("Failed to fetch reviews:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (review) => {
    navigate(`/review/edit/${review.id}`);
  };

  const handleDelete = (reviewId) => {
    setReviews(reviews.filter((r) => r.id !== reviewId));
  };

  if (loading) {
    return <div className="dashboard loading">Loading reviews...</div>;
  }

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <h1>Movie Reviews</h1>
        {isAuthenticated && (
          <button
            className="create-review-btn"
            onClick={() => navigate("/review/create")}
          >
            <FiPlus /> Create Review
          </button>
        )}
      </div>

      {error && <div className="error-message">{error}</div>}

      {!isAuthenticated && (
        <div className="auth-prompt">
          <p>Sign in to share your movie reviews and see all reviews from other users.</p>
          <button onClick={() => navigate("/login")}>Sign In</button>
        </div>
      )}

      {reviews.length === 0 ? (
        <div className="no-reviews">
          <p>No reviews yet. Be the first to share your thoughts!</p>
        </div>
      ) : (
        <div className="reviews-grid">
          {reviews.map((review) => (
            <ReviewCard
              key={review.id}
              review={review}
              onEdit={handleEdit}
              onDelete={handleDelete}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default Dashboard;
