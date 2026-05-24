import React from "react";
import { useParams, Link, useNavigate } from "react-router-dom";

const MovieDetail = ({ movies }) => {
  const { id } = useParams();
  const navigate = useNavigate();

  const movie = movies.find((m) => m.id === parseInt(id));

  if (!movie) {
    return (
      <div className="detail-not-found">
        <h2>🎬 Movie Not Found</h2>
        <p>Sorry, we couldn't find the movie you're looking for.</p>
        <Link to="/" className="back-btn">
          ← Back to Home
        </Link>
      </div>
    );
  }

  const { title, description, posterURL, rating, trailerURL } = movie;

  const getRatingColor = (rating) => {
    if (rating >= 9) return "#27ae60";
    if (rating >= 7) return "#f39c12";
    return "#e74c3c";
  };

  const renderStars = (rating) => {
    const filledStars = Math.round((rating / 10) * 5);
    return (
      <div className="detail-stars">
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

  return (
    <div className="movie-detail">
      {/* Back Navigation */}
      <button className="back-btn" onClick={() => navigate("/")}>
        ← Back to Home
      </button>

      {/* Hero Section */}
      <div className="detail-hero">
        <div className="detail-poster">
          <img
            src={posterURL}
            alt={`${title} poster`}
            onError={(e) => {
              e.target.src =
                "https://via.placeholder.com/300x450?text=No+Poster";
            }}
          />
        </div>

        <div className="detail-info">
          <h1 className="detail-title">{title}</h1>

          <div className="detail-rating-section">
            <span
              className="detail-rating-badge"
              style={{ backgroundColor: getRatingColor(rating) }}
            >
              ⭐ {rating} / 10
            </span>
            {renderStars(rating)}
          </div>

          <div className="detail-description">
            <h3>📖 Description</h3>
            <p>{description}</p>
          </div>
        </div>
      </div>

      {/* Trailer Section */}
      <div className="detail-trailer">
        <h3>🎥 Watch Trailer</h3>
        {trailerURL ? (
          <div className="trailer-container">
            <iframe
              src={trailerURL}
              title={`${title} Trailer`}
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="trailer-iframe"
            ></iframe>
          </div>
        ) : (
          <p className="no-trailer">🚫 No trailer available for this movie.</p>
        )}
      </div>

      {/* Back button at bottom */}
      <div className="detail-footer">
        <Link to="/" className="back-btn-bottom">
          ← Return to All Movies
        </Link>
      </div>
    </div>
  );
};

export default MovieDetail;
