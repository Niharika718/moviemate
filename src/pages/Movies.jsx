import { useEffect, useState } from "react";
import axios from "axios";
import './Movies.css';
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import { auth } from "../firebase";

const API_KEY = "e0c66c4bffeba65a3e41b6e2116bd21d";

const Movies = () => {
    const [movies, setMovies] = useState([]);
    const [search, setSearch] = useState("");
    const [loading, setLoading] = useState(true);
    const [username, setUsername] = useState("");


      useEffect(() => {
  const user = auth.currentUser;

  if (user) {
    setUsername(user.displayName || user.email);
  }
}, []);



    useEffect(() => {
        axios
            .get(`https://api.themoviedb.org/3/movie/popular?api_key=${API_KEY}`)
            .then((res) => {
                setMovies(res.data.results);
                setLoading(false);
            })
            .catch((err) => {
                console.log(err);
                setLoading(false);
            });
    }, []);
    if (loading) {
        return <h2 style={{ textAlign: "center" }}>Loading movies...</h2>;
    }
    
   return (
  <>
    <Navbar />

    <div className="movies-container">
      <h1 className="movies-title">Popular Movies 🎬</h1>

      <input
        type="text"
        placeholder="Search movies..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{
          padding: "10px",
          width: "100%",
          marginBottom: "20px",
          borderRadius: "8px",
        }}
      />

      <div className="movies-grid">
        {movies
          .filter((movie) =>
            movie.title.toLowerCase().includes(search.toLowerCase())
          )
          .map((movie) => (
            <Link
              to={`/movie/${movie.id}`}
              key={movie.id}
              style={{ textDecoration: "none", color: "inherit" }}
            >
              <div className="movie-card">
                <h3 className="movie-title">{movie.title}</h3>

                <img
                  className="movie-poster"
                  src={`https://image.tmdb.org/t/p/w300${movie.poster_path}`}
                  alt={movie.title}
                />

                <p className="movie-rating">
                  ⭐ {movie.vote_average}
                </p>
              </div>
            </Link>
          ))}
      </div>
    </div>
  </>
);
}
export default Movies;