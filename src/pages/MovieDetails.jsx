import { useParams } from "react-router-dom";
import { useState, useEffect } from "react";
import axios from "axios";

import {
  collection,
  addDoc,
  getDocs,
  query,
  orderBy,
  doc,
  setDoc,
  deleteDoc,
} from "firebase/firestore";
import { useNavigate } from "react-router-dom";

import { auth, db } from "../firebase";
import './MovieDetails.css'
const API_KEY = "e0c66c4bffeba65a3e41b6e2116bd21d";

const MovieDetails = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const [trailerKey, setTrailerKey] = useState(null);

  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);

  const [reviews, setReviews] = useState([]);
  const [rating, setRating] = useState(5);
  const [reviewText, setReviewText] = useState("");

  /* ===== AUTH USER STATE (🔥 FIX ADDED) ===== */
  const [currentUser, setCurrentUser] = useState(null);

  const [trailer, setTrailer] = useState(null);
  const [similarMovies, setSimilarMovies] = useState([]);

  useEffect(() => {
  const fetchTrailer = async () => {
    try {
      const res = await axios.get(
        `https://api.themoviedb.org/3/movie/${id}/videos?api_key=${API_KEY}`
      );

      const trailerVideo = res.data.results.find(
        (video) => video.type === "Trailer"
      );

      if (trailerVideo) {
        setTrailer(trailerVideo.key);
      }
    } catch (error) {
      console.log(error);
    }
  };

  if (id) fetchTrailer();
}, [id]);
<p>{movie?.overview}</p>
{/* 🎬 TRAILER */}

{trailer && (
  <div style={{ marginTop: "30px" }}>
    <h2>Trailer 🎬</h2>

    <iframe
      width="560"
      height="315"
      src={`https://www.youtube.com/embed/${trailer}`}
      title="Movie Trailer"
      frameBorder="0"
      allowFullScreen
    ></iframe>
  </div>
)}

useEffect(() => {
  const fetchTrailer = async () => {
    try {
      const res = await axios.get(
        `https://api.themoviedb.org/3/movie/${id}/videos`,
        {
          params: {
            api_key: API_KEY,
          },
        }
      );

      const trailer = res.data.results.find(
        (video) =>
          video.type === "Trailer" &&
          video.site === "YouTube"
      );

      if (trailer) {
        setTrailerKey(trailer.key);
      }

    } catch (error) {
      console.log(error);
    }
  };

  fetchTrailer();
}, [id]);


useEffect(() => {
  const fetchSimilarMovies = async () => {
    try {
      const res = await axios.get(
        `https://api.themoviedb.org/3/movie/${id}/similar?api_key=${API_KEY}`
      );

      setSimilarMovies(res.data.results);
    } catch (error) {
      console.log(error);
    }
  };

  if (id) fetchSimilarMovies();
}, [id]);


  useEffect(() => {
    const unsubscribe = auth.onAuthStateChanged((user) => {
      if (user) {
        setCurrentUser(user);
      } else {
        setCurrentUser(null);
      }
    });

    return () => unsubscribe();
  }, []);


  {/* ================= SIMILAR MOVIES ================= */}

<div className="similar-section">

  <center><h2 style={{textAlign:'center'}}>Similar Movies 🎬</h2></center>

  <div className="similar-movies-grid">
    {similarMovies.map((movie) => (

      <div
        key={movie.id}
        className="similar-movie-card"
        onClick={() => navigate(`/movie/${movie.id}`)}
      >

        <img
          className="similar-movie-poster"
          src={`https://image.tmdb.org/t/p/w200${movie.poster_path}`}
          alt={movie.title}
        />

        <p className="similar-movie-title">{movie.title}</p>

      </div>

    ))}
  </div>

</div>

  /* ================= FETCH MOVIE ================= */

  useEffect(() => {
    const fetchMovie = async () => {
      try {
        const res = await axios.get(
          `https://api.themoviedb.org/3/movie/${id}?api_key=${API_KEY}`
        );

        setMovie(res.data);
        setLoading(false);
      } catch (error) {
        console.log(error);
        setLoading(false);
      }
    };

    if (id) fetchMovie();
  }, [id]);

  /* ================= FETCH REVIEWS ================= */

  useEffect(() => {
    const fetchReviews = async () => {
      try {
        const q = query(
          collection(db, "reviews", id, "movieReviews"),
          orderBy("createdAt", "desc")
        );

        const snapshot = await getDocs(q);

        const reviewsData = snapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));

        setReviews(reviewsData);
      } catch (error) {
        console.log(error);
      }
    };

    if (id) fetchReviews();
  }, [id]);

  /* ================= ADD REVIEW ================= */

  const handleAddReview = async () => {
    try {
      if (!currentUser) return;

      await addDoc(
        collection(db, "reviews", id, "movieReviews"),
        {
          userId: currentUser.uid,
          userEmail: currentUser.email,
          rating,
          text: reviewText,
          createdAt: new Date(),
        }
      );

      alert("Review Added!");

      setReviewText("");
      setRating(5);

      window.location.reload();
    } catch (error) {
      console.log(error);
    }
  };

  /* ================= WATCHLIST ================= */

  const handleWatchlist = async () => {
    try {
      if (!currentUser) return;

      await setDoc(
        doc(db, "watchlist", currentUser.uid, "movies", id),
        {
          addedAt: new Date(),
        }
      );

      alert("Added to Watchlist!");
    } catch (error) {
      console.log(error);
    }
  };

  {/* ===== TRAILER SECTION ===== */}

<div style={{ marginTop: "30px" }}>
  <h2>🎬 Trailer</h2>

  {trailerKey ? (
    <iframe
      width="100%"
      height="400"
      src={`https://www.youtube.com/embed/${trailerKey}`}
      title="Movie Trailer"
      frameBorder="0"
      allowFullScreen
      style={{ borderRadius: "10px" }}
    />
  ) : (
    <p>No Trailer Available</p>
  )}
</div>

  /* ================= DELETE REVIEW ================= */

  const handleDeleteReview = async (reviewId, reviewUserId) => {
    try {
      if (!currentUser || currentUser.uid !== reviewUserId) {
        alert("You cannot delete this review");
        return;
      }

      await deleteDoc(
        doc(db, "reviews", id, "movieReviews", reviewId)
      );

      setReviews(
        reviews.filter((review) => review.id !== reviewId)
      );

      alert("Review Deleted");
    } catch (error) {
      console.log(error);
    }
  };

  /* ================= LOADING ================= */

  if (loading) return <h2>Loading Movie...</h2>;
  if (!movie) return <h2>Movie Not Found</h2>;

  /* ================= UI ================= */

  return (
<div
  style={{
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    padding: "40px",
    color: "white",
    textAlign: "center"
  }}
>
  <h1>{movie.title}</h1>

  <img
    src={`https://image.tmdb.org/t/p/w400${movie?.poster_path}`}
    alt={movie?.title}
    style={{
      width: "300px",
    borderRadius: "10px",
    marginTop: "20px"
    }}
  />

  <p style={{ maxWidth: "700px" }}>{movie.overview}</p>

  <button
    onClick={handleWatchlist}
    style={{
      background: "green",
      color: "white",
      padding: "10px",
      border: "none",
      cursor: "pointer",
      marginTop: "10px"
    }}
  >
    Add to Watchlist
  </button>

      {/* ================= REVIEW FORM ================= */}

      <div style={{ marginTop: "40px" }}>
        <h2>Write a Review ⭐</h2>

        <select
          value={rating}
          onChange={(e) => setRating(Number(e.target.value))}
        >
          {[1, 2, 3, 4, 5].map((num) => (
            <option key={num} value={num}>
              {num} ⭐
            </option>
          ))}
        </select>

        <br />

        <textarea
          placeholder="Write your review..."
          value={reviewText}
          onChange={(e) => setReviewText(e.target.value)}
          style={{
            width: "300px",
            height: "100px",
            marginTop: "10px",
          }}
        />

        <br />

        <button
          onClick={handleAddReview}
          style={{
            background: "blue",
            color: "white",
            padding: "8px",
            border: "none",
            cursor: "pointer",
            marginTop: "10px",
          }}
        >
          Submit Review
        </button>
      </div>

      {/* ================= REVIEWS LIST ================= */}

      <div style={{ marginTop: "40px" }}>
        <h2>User Reviews 💬</h2>

        {reviews.map((review) => {
          console.log("Current User:", currentUser?.uid);
          console.log("Review User:", review.userId);

          return (
            <div
              key={review.id}
              style={{
                background: "#222",
                padding: "10px",
                marginBottom: "10px",
                borderRadius: "8px",
              }}
            >
              <p>
                <strong>{review.userEmail}</strong>
              </p>

              <p>⭐ {review.rating}</p>
              <p>{review.text}</p>

              {/* ✅ FIXED CONDITION */}
              {currentUser?.uid === review.userId && (
                <button
                  onClick={() =>
                    handleDeleteReview(review.id, review.userId)
                  }
                  style={{
                    background: "red",
                    color: "white",
                    border: "none",
                    padding: "6px",
                    cursor: "pointer",
                    marginTop: "5px",
                  }}
                >
                  Delete
                </button>
              )}
            </div>
            
          );
        })}
      </div>
      {/* ===== SIMILAR MOVIES ===== */}

<h2 style={{ marginTop: "40px" }}>
  🎬 Similar Movies
</h2>

<div className="similar-movies-grid">
  {similarMovies.slice(0, 8).map((movie) => (
    <div key={movie.id} className="similar-movie-card">

      <img
        src={`https://image.tmdb.org/t/p/w300${movie.poster_path}`}
        alt={movie.title}
        className="similar-movie-poster"
      />

      <p className="similar-movie-title">
        {movie.title}
      </p>

    </div>
  ))}
</div>
    </div>
  );
};

export default MovieDetails;