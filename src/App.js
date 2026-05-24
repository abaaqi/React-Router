import React, { useState } from "react";
import { Routes, Route } from "react-router-dom";
import MovieList from "./components/MovieList";
import MovieDetail from "./components/MovieDetail";
import Filter from "./components/Filter";
import AddMovieForm from "./components/AddMovieForm";
import "./App.css";

const initialMovies = [
  {
    id: 1,
    title: "Inception",
    description:
      "A thief who steals corporate secrets through dream-sharing technology is given the task of planting an idea into the mind of a C.E.O. But is it truly possible to plant an idea in someone's mind? Dom Cobb is the best in the business, navigating the dangerous world of the subconscious, extracting valuable secrets from deep within the mind during the dream state. Cobb's rare ability has made him a coveted player in the treacherous new world of corporate espionage, but it has also made him an international fugitive and cost him everything he has ever loved.",
    posterURL:
      "https://m.media-amazon.com/images/M/MV5BMjAxMzY3NjcxNF5BMl5BanBnXkFtZTcwNTI5OTM0Mw@@._V1_SX300.jpg",
    rating: 8.8,
    trailerURL: "https://www.youtube.com/embed/YoHD9XEInc0",
  },
  {
    id: 2,
    title: "The Dark Knight",
    description:
      "When the menace known as the Joker wreaks havoc and chaos on the people of Gotham, Batman must accept one of the greatest psychological and physical tests of his ability to fight injustice. With the help of Lt. Jim Gordon and District Attorney Harvey Dent, Batman sets out to dismantle the remaining criminal organizations that plague the streets. The partnership proves to be effective, but they soon find themselves prey to a reign of chaos unleashed by a rising criminal mastermind known as the Joker.",
    posterURL:
      "https://m.media-amazon.com/images/M/MV5BMTMxNTMwODM0NF5BMl5BanBnXkFtZTcwODAyMTk2Mw@@._V1_SX300.jpg",
    rating: 9.0,
    trailerURL: "https://www.youtube.com/embed/EXeTwQWrcwY",
  },
  {
    id: 3,
    title: "Interstellar",
    description:
      "A team of explorers travel through a wormhole in space in an attempt to ensure humanity's survival. Earth's future has been riddled by disasters, famines, and droughts. There is only one way to ensure mankind's survival: interstellar travel. A newly discovered wormhole in the far reaches of our solar system allows a team of astronauts to go where no man has gone before, a planet that may have the right environment to sustain human life.",
    posterURL:
      "https://m.media-amazon.com/images/M/MV5BZjdkOTU3MDktN2IxOS00OGEyLWFmMjktY2FiMmZkNWIyODZiXkEyXkFqcGdeQXVyMTMxODk2OTU@._V1_SX300.jpg",
    rating: 8.6,
    trailerURL: "https://www.youtube.com/embed/zSWdZVtXT7E",
  },
  {
    id: 4,
    title: "Breaking Bad",
    description:
      "A high school chemistry teacher diagnosed with inoperable lung cancer turns to manufacturing and selling methamphetamine in order to secure his family's future. Walter White, a struggling high school chemistry teacher, is diagnosed with advanced lung cancer. He turns to a life of crime, producing and selling methamphetamine with a former student, Jesse Pinkman, to secure his family's financial future before he dies.",
    posterURL:
      "https://m.media-amazon.com/images/M/MV5BYmQ4YWMxYjUtNjZmYi00MDdmLWJjOTUtYjc2OGQyNzc3NTBlXkEyXkFqcGdeQXVyMTMzNDExODE5._V1_SX300.jpg",
    rating: 9.5,
    trailerURL: "https://www.youtube.com/embed/HhesaQXLuRY",
  },
  {
    id: 5,
    title: "The Shawshank Redemption",
    description:
      "Two imprisoned men bond over a number of years, finding solace and eventual redemption through acts of common decency. Andy Dufresne, a successful banker, is arrested for the murders of his wife and her lover, and is sentenced to life imprisonment at the Shawshank prison. He becomes the most unconventional prisoner ever to reside there and his story of hope, friendship and resilience continues to inspire generations.",
    posterURL:
      "https://m.media-amazon.com/images/M/MV5BNDE3ODcxYzMtY2YzZC00NiYyLTg3MzMtNjQ4YjgwMjhjYTNhXkEyXkFqcGdeQXVyNzkwMjQ5NzM@._V1_SX300.jpg",
    rating: 9.3,
    trailerURL: "https://www.youtube.com/embed/6hB3S9d6u0Q",
  },
];

function App() {
  const [movies, setMovies] = useState(initialMovies);
  const [filterTitle, setFilterTitle] = useState("");
  const [filterRating, setFilterRating] = useState(0);
  const [showForm, setShowForm] = useState(false);

  const filteredMovies = movies.filter((movie) => {
    if (!movie) return false;
    const matchesTitle = movie.title
      .toLowerCase()
      .includes(filterTitle.toLowerCase());
    const matchesRating = movie.rating >= filterRating;
    return matchesTitle && matchesRating;
  });

  const handleAddMovie = (newMovie) => {
    if (!newMovie || !newMovie.title) return;
    const movieToAdd = {
      id: Date.now(),
      title: newMovie.title,
      description: newMovie.description,
      posterURL: newMovie.posterURL,
      rating: parseFloat(newMovie.rating),
      trailerURL: newMovie.trailerURL,
    };
    setMovies((prevMovies) => [...prevMovies, movieToAdd]);
    setShowForm(false);
  };

  return (
    <div className="app">
      <Routes>
        {/* Home Page */}
        <Route
          path="/"
          element={
            <>
              <header className="app-header">
                <h1>🎬 My Movie App</h1>
                <button
                  className="add-btn"
                  onClick={() => setShowForm(!showForm)}
                >
                  {showForm ? "✕ Cancel" : "+ Add Movie"}
                </button>
              </header>

              {showForm && <AddMovieForm onAddMovie={handleAddMovie} />}

              <Filter
                filterTitle={filterTitle}
                filterRating={filterRating}
                onTitleChange={setFilterTitle}
                onRatingChange={setFilterRating}
              />

              <p className="movie-count">
                Showing <strong>{filteredMovies.length}</strong> of{" "}
                <strong>{movies.length}</strong> movies
              </p>

              <MovieList movies={filteredMovies} />
            </>
          }
        />

        {/* Movie Detail Page */}
        <Route path="/movie/:id" element={<MovieDetail movies={movies} />} />
      </Routes>
    </div>
  );
}

export default App;
