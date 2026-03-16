import Navbar from "../components/Navbar";
import './Genres.css'
import axios from "axios";
import { useState, useEffect } from "react";


const API_KEY = "e0c66c4bffeba65a3e41b6e2116bd21d";

const genres = [
    { id: 28, name: "Action" },
    { id: 35, name: "Comedy" },
    { id: 53, name: "Thriller" },
    { id: 10749, name: "Romance" },
    { id: 27, name: "Horror" },
];

const Genres = () => {
    const [selectedGenre, setSelectedGenre] = useState(null);
    const [movies, setMovies] = useState([]);

    /* FETCH MOVIES BY GENRE */
    useEffect(() => {
        const fetchMovies = async () => {
            if (!selectedGenre) return;

            try {
                const res = await axios.get(
                    `https://api.themoviedb.org/3/discover/movie?api_key=${API_KEY}&with_genres=${selectedGenre}`
                );

                setMovies(res.data.results);
            } catch (err) {
                console.log(err);
            }
        };

        fetchMovies();
    }, [selectedGenre]);


    return (
        <>
            <Navbar />
            <div className="genres-container">
                <h1 className="genres-title">🎭 Movie Genres</h1>

                
        {/* GENRE BUTTONS */}
        <div className="genres-grid">
          {genres.map((genre) => (
            <div
              key={genre.id}
              className="genre-card"
              onClick={() => setSelectedGenre(genre.id)}
            >
              {genre.name}
            </div>
          ))}
        </div>

                  {/* MOVIES */}
        {movies.length > 0 && (
          <>
            <h2 className="genres-title">Movies</h2>

            <div className="movies-grid">
              {movies.map((movie) => (
                <div key={movie.id} className="movie-card">
                  <img
                    src={`https://image.tmdb.org/t/p/w300${movie.poster_path}`}
                    alt={movie.title}
                    className="movie-poster"
                  />
                  <div className="movie-title">{movie.title}</div>
                </div>
              ))}
            </div>
          </>
        )}
            </div>
        </>
    );
};

export default Genres;