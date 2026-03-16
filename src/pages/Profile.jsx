import { useEffect, useState } from "react";
import { auth, db } from "../firebase";
import {
  doc,
  getDoc,
  updateDoc,
  collection,
  collectionGroup,
  getDocs,
  query,
  where,
} from "firebase/firestore";
import axios from "axios";
import Navbar from "../components/Navbar";
import "./Profile.css";

const API_KEY = "e0c66c4bffeba65a3e41b6e2116bd21d";

const Profile = () => {

  /* ================= STATES ================= */

  const [user, setUser] = useState(null);
  const [loadingUser, setLoadingUser] = useState(true);

  const [profile, setProfile] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [watchlist, setWatchlist] = useState([]);
  const [movieDetails, setMovieDetails] = useState({});
  const [watchlistDetails, setWatchlistDetails] = useState({});

  const [image, setImage] = useState(null);
  const [imageUrl, setImageUrl] = useState("");
  const [uploading, setUploading] = useState(false);
  


  /* ================= AUTH ================= */

  useEffect(() => {
    const unsubscribe = auth.onAuthStateChanged((u) => {
      setUser(u);
      setLoadingUser(false);
    });

    return () => unsubscribe();
  }, []);

  /* ================= FETCH PROFILE ================= */

  useEffect(() => {
    if (!user) return;

    const fetchProfile = async () => {
      const docRef = doc(db, "profiles", user.uid);
      const snap = await getDoc(docRef);

      if (snap.exists()) {
        setProfile(snap.data());
        setImageUrl(snap.data().profilePicture || "");
      } else {
        setProfile({});
      }
    };

    fetchProfile();
  }, [user]);

  /* ================= FETCH REVIEWS ================= */

  useEffect(() => {
    if (!user) return;

    const fetchReviews = async () => {
      const reviewsRef = collectionGroup(db, "movieReviews");
      const q = query(reviewsRef, where("userId", "==", user.uid));
      const snapshot = await getDocs(q);

      let allReviews = [];

      snapshot.forEach((docSnap) => {
        const data = docSnap.data();

        allReviews.push({
          id: docSnap.id,
          ...data,
          movieId: docSnap.ref.parent.parent.id,
        });
      });

      setReviews(allReviews);
    };

    fetchReviews();
  }, [user]);

  /* ================= FETCH MOVIE DETAILS ================= */

  useEffect(() => {
    const fetchMovieDetails = async () => {
      let details = {};

      for (let review of reviews) {
        if (!details[review.movieId]) {
          try {
            const res = await axios.get(
              `https://api.themoviedb.org/3/movie/${review.movieId}?api_key=${API_KEY}`
            );
            details[review.movieId] = res.data;
          } catch (err) {
            console.log(err);
          }
        }
      }

      setMovieDetails(details);
    };

    if (reviews.length > 0) fetchMovieDetails();

  }, [reviews]);

  /* ================= FETCH WATCHLIST ================= */

  useEffect(() => {
    if (!user) return;

    const fetchWatchlist = async () => {
      const snapshot = await getDocs(
        collection(db, "watchlist", user.uid, "movies")
      );

      let movies = [];

      snapshot.forEach((docSnap) => {
        const data = docSnap.data();

        movies.push({
          id: docSnap.id,
          movieId: data.movieId || docSnap.id,
          ...data,
        });
      });

      setWatchlist(movies);
    };

    fetchWatchlist();
  }, [user]);

  /* ================= FETCH WATCHLIST DETAILS ================= */

  useEffect(() => {
    const fetchWatchlistMovies = async () => {

      let details = {};

      for (let movie of watchlist) {

        if (!movie.movieId) continue;

        try {
          const res = await axios.get(
            `https://api.themoviedb.org/3/movie/${movie.movieId}?api_key=${API_KEY}`
          );

          details[movie.movieId] = res.data;

        } catch (err) {
          console.log(err);
        }
      }

      setWatchlistDetails(details);
    };

    if (watchlist.length > 0) fetchWatchlistMovies();

  }, [watchlist]);

  /* ================= CLOUDINARY UPLOAD ================= */

 const uploadImage = async () => {

  if (!image || !user) return;

  setUploading(true);

  const formData = new FormData();
  formData.append("file", image);
  formData.append("upload_preset", "profile_present");

  // ✅ FORCE SAME IMAGE NAME (OVERWRITE)
  formData.append("public_id", `profileImages/${user.uid}`);

  try {

    const res = await axios.post(
      "https://api.cloudinary.com/v1_1/dohvkctdv/image/upload",
      formData
    );

    const uploadedUrl = res.data.secure_url;

    await updateDoc(doc(db, "profiles", user.uid), {
      profilePicture: uploadedUrl,
    });

    setImageUrl(uploadedUrl);
    setImage(null);

  } catch (err) {
    console.log(err);
  }

  setUploading(false);
};



const deleteProfilePic = async () => {

  if (!user) return;

  await updateDoc(doc(db, "profiles", user.uid), {
    profilePicture: "",
  });

  setImageUrl("");
};

<button onClick={deleteProfilePic}>
  Delete Profile Picture
</button>

  /* ================= LOADING CHECK ================= */

  if (loadingUser) return <h2>Loading...</h2>;
  if (!user) return <h2>Please Login</h2>;

  /* ================= RETURN ================= */

  return (
    <>
      <Navbar />

      <div className="profile-container" style={{display:'flex'}}>
        <h1>My Profile</h1>

<div className="profile-image-wrapper " style={{ textAlign: "center", marginBottom: "20px" }}>

  {/* CLICK IMAGE TO CHANGE */}
  <label htmlFor="imageUpload" className="image-label" style={{ cursor: "pointer" }}>
    <img
      src={imageUrl || "https://via.placeholder.com/150"}
      alt="Profile"
      className="profile-circle"
      style={{ width: "150px", height: "150px", borderRadius: "50%", objectFit: "cover", border: "2px solid orange" }}
    />
  </label>
 {/* IMAGE UPLOAD INPUT */}
  <input
    id="imageUpload"
    type="file"
    accept="image/*"
    hidden
    onChange={(e) => setImage(e.target.files[0])}
  />
{/* BUTTONS BELOW IMAGE */}
  <div style={{ marginTop: "10px" }}>
    <button onClick={uploadImage} style={{ padding: "5px 10px", marginRight: "10px" ,backgroundColor:'rgba(219, 13, 238, 0.33)' }}>
      Upload Profile Picture
    </button>

    <button onClick={deleteProfilePic} style={{ padding: "5px 10px", marginRight: "10px" ,backgroundColor:'rgba(179, 14, 179, 0.4)' }}>
      Delete Profile Picture
    </button>
  </div>

</div>

{/* ------------details profile-------------- */}

        {profile && Object.keys(profile).length > 0 ? (
          <>
            <p><strong>Name:</strong> {profile.name}</p>
            <p><strong>Age:</strong> {profile.age}</p>
            <p><strong>Gender:</strong> {profile.gender}</p>
            <h3>🎬 Movie Preferences</h3>
            <p><strong>Genres:</strong> {profile.genres}</p>
            <p><strong>Favorite Actors:</strong> {profile.actor}</p>
          </>
        ) : (
          <p>No profile found</p>
        )}
      </div>

      {/* ================= REVIEWS ================= */}

      <div className="profile-container" style={{display:'flex'}}>
        <h2>⭐ My Reviews ({reviews.length})</h2>

        {reviews.length === 0 ? (
          <p>No reviews yet.</p>
        ) : (
          reviews.map((review) => {
            const movie = movieDetails[review.movieId];

            return (
              <div key={review.id} className="review-card">

                {movie?.poster_path && (
                  <img
                    src={`https://image.tmdb.org/t/p/w200${movie.poster_path}`}
                    alt={movie.title}
                  />
                )}

                <div>
                  {movie && <h4>{movie.title}</h4>}
                  <p>⭐ {review.rating} / 5</p>
                  <p>{review.text}</p>
                </div>

              </div>
            );
          })
        )}
      </div>

      {/* ================= WATCHLIST ================= */}

      <div className="watchlist-section">
        <h2>📌 My Watchlist ({watchlist.length})</h2>

        {watchlist.length === 0 ? (
          <p>No movies added yet</p>
        ) : (
          <div className="watchlist-grid">
            {watchlist.map((movie) => {

              const m = watchlistDetails[movie.movieId];

              return (
                <div key={movie.id} className="watchlist-card">

                  {m?.poster_path && (
                    <img
                      src={`https://image.tmdb.org/t/p/w300${m.poster_path}`}
                      alt={m?.title}
                    />
                  )}

                  {m && <p>{m.title}</p>}

                </div>
              );
            })}
          </div>
        )}
      </div>

    </>
  );
};

export default Profile;