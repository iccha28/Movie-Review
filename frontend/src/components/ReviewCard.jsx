import { useState } from "react";
import { useAuth } from "../context/useAuth";
import { FiEdit2, FiTrash2, FiStar } from "react-icons/fi";
import { del } from "../api/apiClient";
import "./ReviewCard.css";

const ReviewCard = ({ review, onEdit, onDelete }) => {
  const { user } = useAuth();
  const [isDeleting, setIsDeleting] = useState(false);

  const canEdit = user && (user.id === review.user_id || user.role === "admin");

  const handleDelete = async () => {
    if (window.confirm("Are you sure you want to delete this review?")) {
      try {
        setIsDeleting(true);
        await del(`/api/reviews/${review.id}`);
        onDelete(review.id);
      } catch (error) {
        alert("Failed to delete review: " + error.message);
      } finally {
        setIsDeleting(false);
      }
    }
  };

  const renderStars = (rating) => {
    return (
      <div className="stars">
        {Array.from({ length: 5 }).map((_, i) => (
          <FiStar
            key={i}
            className={i < rating ? "star filled" : "star"}
          />
        ))}
      </div>
    );
  };

  return (
    <div className="review-card">
      <div className="review-header">
        <div>
          <h3>{review.review_title}</h3>
          <p className="movie-title">📽️ {review.movie_name}</p>
          <p className="author">By {review.name}</p>
        </div>
        {canEdit && (
          <div className="review-actions">
            <button
              className="edit-btn"
              onClick={() => onEdit(review)}
              title="Edit"
            >
              <FiEdit2 />
            </button>
            <button
              className="delete-btn"
              onClick={handleDelete}
              disabled={isDeleting}
              title="Delete"
            >
              <FiTrash2 />
            </button>
          </div>
        )}
      </div>

      <div className="review-rating">
        {renderStars(review.rating)}
        <span className="rating-text">{review.rating}/5</span>
      </div>

      {review.movie_poster && (
        <div className="review-poster">
          <img src={review.movie_poster} alt="Movie poster" />
        </div>
      )}

      <div className="review-content">
        {review.review_content}
      </div>

      <div className="review-date">
        {new Date(review.created_at).toLocaleDateString()}
      </div>
    </div>
  );
};

export default ReviewCard;
