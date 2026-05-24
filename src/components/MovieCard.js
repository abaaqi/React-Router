import React from "react";
import { Link } from "react-router-dom";

const MovieCard = ({ movie }) => {
  if (!movie) return null;

  const { id, title, posterURL, rating } = movie;

  const renderStars = (rating) => {
    const filledStars = Math.round((rating / 10) * 5);
    return (
      <div className="stars">
        {[...Array(5)].map((_, index) => (
          <span
            key={index}
            className={index < filledStars ? "star filled" : "star"}
          >
            ★
          </span>
        ))}
      </div>
    );
  };

  const getRatingColor = (rating) => {
    if (rating >= 9) return "#27ae60";
    if (rating >= 7) return "#f39c12";
    return "#e74c3c";
  };

  return (
    <Link to={`/movie/${id}`} className="movie-card-link">
      <div className="movie-card">
        <div className="poster-container">
          <img
            src={posterURL}
            alt={`${title} poster`}
            className="movie-poster"
            onError={(e) => {
              e.target.src =
                "https://via.placeholder.com/300x450?text=No+Poster";
            }}
          />
          <div
            className="rating-badge"
            style={{ backgroundColor: getRatingColor(rating) }}
          >
            ⭐ {rating}
          </div>
          <div className="card-overlay">
            <span className="play-icon">▶</span>
            <span className="overlay-text">View Details</span>
          </div>
        </div>

        <div className="movie-info">
          <h2 className="movie-title">{title}</h2>
          {renderStars(rating)}
          <p className="card-hint">Click to see trailer & details →</p>
        </div>
      </div>
    </Link>
  );
};

export default MovieCard;
