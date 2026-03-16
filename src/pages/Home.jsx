import { useState, useEffect } from "react";
import { auth, db } from "../firebase";
import { signOut, onAuthStateChanged } from "firebase/auth";
import { doc, getDoc } from "firebase/firestore";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "./Home.css";

const API_KEY = "e0c66c4bffeba65a3e41b6e2116bd21d";

const Home = () => {

  const navigate = useNavigate();

  const [movies, setMovies] = useState([]);
  const [page, setPage] = useState(1);

  /* ===== GET USER PROFILE ===== */

useEffect(() => {

  const unsubscribe = onAuthStateChanged(auth, async (user) => {

    if (!user) {
      setLoadingUser(false);
      return;
    }

    try {

      const ref = doc(db, "profiles", user.uid);
      const snap = await getDoc(ref);

      if (snap.exists()) {
        const data = snap.data();
        setDisplayName(data.name || user.email);
      } else {
        setDisplayName(user.email);
      }

    } catch (err) {
      console.log(err);
      setDisplayName(user.email);
    }

    setLoadingUser(false);

  });

  return () => unsubscribe();

}, []);

  /* ===== FETCH MOVIES ===== */

  useEffect(() => {

    const fetchMovies = async () => {

      try {

        const res = await axios.get(
          "https://api.themoviedb.org/3/movie/popular",
          {
            params: {
              api_key: API_KEY,
              page: page
            }
          }
        );

        setMovies(res.data.results);

        window.scrollTo(0, 0);

      } catch (error) {
        console.log(error);
      }

    };

    fetchMovies();

  }, [page]);

  /* ===== LOGOUT ===== */

  const handleLogout = async () => {
    await signOut(auth);
    navigate("/");
  };


  return (

    <div className="home-container">

      {/* ===== LOGOUT BUTTON ===== */}

      {/* <button className="logout-btn" onClick={handleLogout}>
        Logout
      </button> */}

      {/* ===== MOVIE TITLE ===== */}

      <h2 className="section-title">🎬 Popular Movies</h2>

      {/* ===== MOVIES GRID ===== */}

      <div className="movies-grid">

        {movies.map((movie) => (

          <div
            key={movie.id}
            className="movie-card"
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

      {/* ===== PAGINATION ===== */}

      <div className="pagination">

        <button
          onClick={() => setPage((prev) => Math.max(prev - 1, 1))}
          disabled={page === 1}
        >
          ⬅ Prev
        </button>

        <span>Page {page}</span>

        <button onClick={() => setPage((prev) => prev + 1)}>
          Next ➡
        </button>

      </div>

    </div>

  );

};

export default Home;