import { useEffect, useState } from "react";
import axios from "axios";
import Navbar from "../components/Navbar";
import "./TopRated.css";

const API_KEY = "e0c66c4bffeba65a3e41b6e2116bd21d";

const TopRated = () => {

  const [movies, setMovies] = useState([]);

  useEffect(() => {

    const fetchTopRated = async () => {
      try {

        const res = await axios.get(
          `https://api.themoviedb.org/3/movie/top_rated?api_key=${API_KEY}`
        );

        setMovies(res.data.results);

      } catch (error) {
        console.log(error);
      }
    };

    fetchTopRated();

  }, []);

  return (
    <>
      <Navbar />

      <div className="toprated-container">

        <h1 className="toprated-title">
          ⭐ Top Rated Movies
        </h1>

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

              <div className="movie-rating">
                ⭐ {movie.vote_average}
              </div>

            </div>
          ))}

        </div>

      </div>
    </>
  );
};

export default TopRated;