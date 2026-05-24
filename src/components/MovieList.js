import React from "react";
import MovieCard from "./MovieCard";

const MovieList = ({ movies }) => {
  if (!movies || !Array.isArray(movies)) {
    return (
      <div className="no-movies">
        <p>⚠️ Something went wrong loading movies.</p>
      </div>
    );
  }

  if (movies.length === 0) {
    return (
      <div className="no-movies">
        <p>
          🎭 No movies found. Try adjusting your filters or add a new movie!
        </p>
      </div>
    );
  }

  return (
    <div className="movie-list">
      {movies.map((movie) =>
        movie && movie.id ? <MovieCard key={movie.id} movie={movie} /> : null,
      )}
    </div>
  );
};

export default MovieList;
