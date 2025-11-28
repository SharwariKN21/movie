import React, { useState, useEffect } from 'react';
import axios from 'axios';
import '../styles/Movietable.css';

function Movietable() {
  const [movies, setMovies] = useState([]);
  const [titleFilter, setTitleFilter] = useState('');
  const [genreFilter, setGenreFilter] = useState('');
  const [allGenres, setAllGenres] = useState([]);
  const [selectedMovie, setSelectedMovie] = useState(null);

  useEffect(() => {
    axios
      .get('https://raw.githubusercontent.com/prust/wikipedia-movie-data/master/movies.json')
      .then((res) => {
        const limitedMovies = res.data.slice(0, 500);
        setMovies(limitedMovies);

        const genreSet = new Set();
        limitedMovies.forEach((movie) => {
          movie.genres.forEach((genre) => genreSet.add(genre));
        });
        setAllGenres([...genreSet]);
      })
      .catch((err) => console.error('Error fetching movies:', err));
  }, []);

  const filteredMovies = movies.filter(({ title, genres }) => {
    const matchesTitle = title.toLowerCase().includes(titleFilter.toLowerCase());
    const matchesGenre = !genreFilter || genres.includes(genreFilter);
    return matchesTitle && matchesGenre;
  });

  return (
    <div className="movie-container">
      <h1 className="movie-heading">Movie Explorer</h1>

      {!selectedMovie && (
        <div className="movie-filters">
          <input
            type="text"
            placeholder="Search by title"
            value={titleFilter}
            onChange={(e) => setTitleFilter(e.target.value)}
            className="movie-input"
          />
          <select
            value={genreFilter}
            onChange={(e) => setGenreFilter(e.target.value)}
            className="movie-select"
          >
            <option value="">All Genres</option>
            {allGenres.map((genre, idx) => (
              <option key={idx} value={genre}>
                {genre}
              </option>
            ))}
          </select>
        </div>
      )}

      {selectedMovie ? (
        <div className="movie-details">
          <h2>{selectedMovie.title}</h2>
          <p><strong>Year:</strong> {selectedMovie.year}</p>
          <p><strong>Cast:</strong> {selectedMovie.cast.join(', ')}</p>
          <p><strong>Genres:</strong> {selectedMovie.genres.join(', ')}</p>
          <button className="back-button" onClick={() => setSelectedMovie(null)}>Back</button>
        </div>
      ) : (
        <div className="movie-grid">
          {filteredMovies.map((movie, idx) => (
            <div
              className="movie-card"
              key={idx}
              onClick={() => setSelectedMovie(movie)}
            >
              <img
                src={`https://placehold.co/180x250?text=${encodeURIComponent(movie.title)}`}
                alt={movie.title}
                className="movie-img"
              />
              <div className="movie-info">
                <p className="movie-title">{movie.title}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Movietable;
