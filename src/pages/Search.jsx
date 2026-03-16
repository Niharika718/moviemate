import { useState } from "react";
import axios from "axios";
import Navbar from "../components/Navbar";
import "./Search.css";

const API_KEY = "e0c66c4bffeba65a3e41b6e2116bd21d";

const Search = () => {

  const [query, setQuery] = useState("");
  const [movies, setMovies] = useState([]);

  const handleSearch = async () => {

    if (!query) return;

    try {

      const res = await axios.get(
        `https://api.themoviedb.org/3/search/movie?api_key=${API_KEY}&query=${query}`
      );

      setMovies(res.data.results);

    } catch (error) {
      console.log(error);
    }
  };

  return (
    <>
      <Navbar />

      <div className="search-container">

        <h1 className="search-title">🔎 Search Movies</h1>

        <div className="search-box">

          <input
            type="text"
            placeholder="Search movie..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />

          <button onClick={handleSearch}>
            Search
          </button>

        </div>

        <div className="movies-grid">

          {movies.map((movie) => (
            <div key={movie.id} className="movie-card">

              <img
                src={`https://image.tmdb.org/t/p/w300${movie.poster_path}`}
                alt={movie.title}
              />

              <div className="movie-title">
                {movie.title}
              </div>

            </div>
          ))}

        </div>

      </div>
    </>
  );
};

export default Search;