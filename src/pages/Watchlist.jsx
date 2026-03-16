import { useEffect, useState } from "react";
import { collection, getDocs, doc,deleteDoc } from "firebase/firestore";
import { db, auth } from "../firebase";
import axios from "axios";
import Navbar from "../components/Navbar";


const API_KEY ="e0c66c4bffeba65a3e41b6e2116bd21d"; 

const Watchlist = () => {
  const [movies, setMovies] = useState([]);

  useEffect(() => {
    const fetchWatchlist = async () => {
      try {
        const user = auth.currentUser;

        if (!user) return;

        // 🔥 Get watchlist from Firestore
        const watchlistRef = collection(db, "watchlist", user.uid, "movies");
        const snapshot = await getDocs(watchlistRef);

        const movieIds = snapshot.docs.map((doc) => doc.id);

        // 🔥 Fetch movie details from TMDB
        const moviePromises = movieIds.map((id) =>
          axios.get(
            `https://api.themoviedb.org/3/movie/${id}?api_key=${API_KEY}`
          )
        );

        const movieResults = await Promise.all(moviePromises);

        setMovies(movieResults.map((res) => res.data));
      } catch (error) {
        console.log(error);
      }
    };

    fetchWatchlist();
  }, []);
  const handleRemove = async (movieId) => {
  try {
    const user = auth.currentUser;

    if (!user) return;

   await deleteDoc(
  doc(db, "watchlist", user.uid, "movies", movieId.toString())
);

    // Remove movie from UI after deleting
    setMovies(
  movies.filter((movie) => movie.id.toString() !== movieId.toString())
);

    alert("Removed from Watchlist");
  } catch (error) {
    console.log(error);
  }
};

  return (
    <>
      <Navbar />

      <div className="movies-container">
        <h1 className="movies-title" style={{textAlign: 'center'}}>My Watchlist ⭐</h1>

        <div className="movies-grid">
          {movies.map((movie) => (
            <div key={movie.id} className="movie-card" >
              <h3 className="movie-title">{movie.title}</h3>

              <img
                className="movie-poster"
                src={`https://image.tmdb.org/t/p/w300${movie.poster_path}`}
                alt={movie.title}
              />

              <p className="movie-rating">
                ⭐ {movie.vote_average}
              </p>
              <button
  onClick={() => handleRemove(movie.id)}
  style={{
    backgroundColor: "red",
    color: "white",
    border: "none",
    padding: "8px",
    cursor: "pointer",
    marginTop: "10px",
  }}
>
  Remove
</button>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default Watchlist;