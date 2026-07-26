

const MovieCard = ({ title, image, rating, review }) => {
  return (
    <div className="movie-card">
      <img src={image} alt={title} />

      <div className="movie-info">
        <h3>{title}</h3>

        <p>⭐ {rating}/10</p>

        <p>{review}</p>

        <button>Read Review</button>
      </div>
    </div>
  );
};

export default MovieCard;