import { useEffect, useState } from "react";
import axios from "axios";
import Navbar from "../components/Navbar";
import "./Trending.css";
import { useNavigate } from "react-router-dom";

const API_KEY = "e0c66c4bffeba65a3e41b6e2116bd21d";

const Trending = () => {
  const [movies, setMovies] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchTrending = async () => {
      try {
        const res = await axios.get(
          `https://api.themoviedb.org/3/trending/movie/week`,
          {
            params: {
              api_key: API_KEY,
            },
          }
        );

        setMovies(res.data.results);
      } catch (error) {
        console.log(error);
      }
    };

    fetchTrending();
  }, []);

  return (
    <>
      <Navbar />

      <div className="trending-container">
        <center><h1 >🔥 Trending Movies</h1></center>

        <div className="trending-grid">
          {movies.map((movie) => (
            <div
              key={movie.id}
              className="trending-card"
              onClick={() => navigate(`/movie/${movie.id}`)}
            >
              <img
                src={`https://image.tmdb.org/t/p/w300${movie.poster_path}`}
                alt={movie.title}
              />

              <h4>{movie.title}</h4>
              <p>⭐ {movie.vote_average}</p>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default Trending;