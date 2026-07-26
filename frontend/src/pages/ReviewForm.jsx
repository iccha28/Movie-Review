import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useAuth } from "../context/useAuth";
import { post, put, get } from "../api/apiClient";
import { FiImage } from "react-icons/fi";
import "./ReviewForm.css";

const ReviewForm = () => {
  const navigate = useNavigate();
  const { reviewId } = useParams();
  const { isAuthenticated } = useAuth();

  const [formData, setFormData] = useState({
    movieName: "",
    reviewTitle: "",
    reviewContent: "",
    rating: 5,
  });

  const [posterImage, setPosterImage] = useState(null);
  const [previewImage, setPreviewImage] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [fetching, setFetching] = useState(false);

  // ✅ derive editing state directly
  const isEditing = Boolean(reviewId);

  const fetchReview = async () => {
    try {
      setFetching(true);
      const data = await get(`/api/reviews/${reviewId}`);
      setFormData({
        movieName: data.movieName,
        reviewTitle: data.reviewTitle,
        reviewContent: data.reviewContent,
        rating: data.rating,
      });
      if (data.posterImage) {
        setPreviewImage(data.posterImage);
      }
    } catch (err) {
      setError("Failed to load review: " + err.message);
    } finally {
      setFetching(false);
    }
  };

  useEffect(() => {
    if (!isAuthenticated) {
      navigate("/login");
      return;
    }
    if (reviewId) {
      fetchReview();
    }
  }, [isAuthenticated, reviewId, navigate]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: name === "rating" ? parseInt(value) : value,
    }));
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setPosterImage(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreviewImage(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const formDataObj = new FormData();
      formDataObj.append("movieName", formData.movieName);
      formDataObj.append("reviewTitle", formData.reviewTitle);
      formDataObj.append("reviewContent", formData.reviewContent);
      formDataObj.append("rating", formData.rating);

      if (posterImage) {
        formDataObj.append("posterImage", posterImage);
      }

      if (isEditing) {
        await put(`/api/reviews/${reviewId}`, formDataObj);
        alert("Review updated successfully!");
      } else {
        await post("/api/reviews", formDataObj);
        alert("Review created successfully!");
      }

      navigate("/");
    } catch (err) {
      setError(err.message || "Failed to submit review");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="review-form-container">
      <div className="review-form">
        <h1>{isEditing ? "Edit Review" : "Create Review"}</h1>

        {error && <div className="error-message">{error}</div>}
        {fetching && <div className="loading-message">Loading review...</div>}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="movieName">Movie Name *</label>
            <input
              id="movieName"
              type="text"
              name="movieName"
              value={formData.movieName}
              onChange={handleChange}
              placeholder="Enter movie name"
              required
              maxLength="255"
            />
          </div>

          <div className="form-group">
            <label htmlFor="reviewTitle">Review Title *</label>
            <input
              id="reviewTitle"
              type="text"
              name="reviewTitle"
              value={formData.reviewTitle}
              onChange={handleChange}
              placeholder="Enter review title"
              required
              maxLength="255"
            />
          </div>

          <div className="form-group">
            <label htmlFor="reviewContent">Your Review *</label>
            <textarea
              id="reviewContent"
              name="reviewContent"
              value={formData.reviewContent}
              onChange={handleChange}
              placeholder="Share your thoughts about this movie..."
              required
              rows="8"
            />
          </div>

          <div className="form-group">
            <label htmlFor="rating">Rating *</label>
            <div className="rating-selector">
              {[1, 2, 3, 4, 5].map((num) => (
                <button
                  key={num}
                  type="button"
                  className={`rating-btn ${formData.rating >= num ? "active" : ""}`}
                  onClick={() => setFormData((prev) => ({ ...prev, rating: num }))}
                  title={`${num} stars`}
                >
                  ★
                </button>
              ))}
              <span className="rating-value">{formData.rating}/5</span>
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="posterImage">
              <FiImage /> Movie Poster Image (Optional)
            </label>
            <div className="image-upload">
              <input
                id="posterImage"
                type="file"
                name="posterImage"
                onChange={handleImageChange}
                accept="image/*"
              />
              {previewImage && (
                <div className="image-preview">
                  <img src={previewImage} alt="Preview" />
                  <p>Image preview</p>
                </div>
              )}
            </div>
          </div>

          <div className="form-actions">
            <button
              type="button"
              className="cancel-btn"
              onClick={() => navigate("/")}
            >
              Cancel
            </button>
            <button
              type="submit"
              className="submit-btn"
              disabled={loading}
            >
              {loading
                ? "Submitting..."
                : isEditing
                ? "Update Review"
                : "Create Review"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ReviewForm;
