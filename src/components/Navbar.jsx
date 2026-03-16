import { Link, useNavigate } from "react-router-dom";
import { auth } from "../firebase";
import { signOut } from "firebase/auth";
import { useEffect, useState } from "react";
import "./Navbar.css";

const Navbar = () => {

  const navigate = useNavigate();
  const [darkMode, setDarkMode] = useState(true);

  useEffect(() => {
    document.body.className = darkMode ? "dark" : "light";
  }, [darkMode]);

  const handleLogout = async () => {
    await signOut(auth);
    navigate("/login");
  };

  return (
    <nav className="navbar">

      {/* LEFT */}
      <div className="logo">🎬 MovieMate</div>

      {/* CENTER */}
      <div className="nav-links">
        <Link to="/home">Home</Link>
        <Link to="/search">Search</Link>
        <Link to="/toprated">Top Rated</Link>
        <Link to="/trending">Trending</Link>
        <Link to="/genres">Genres</Link>
        <Link to="/watchlist">Watchlist</Link>
        <Link to="/profile">Profile</Link>
      </div>

      {/* RIGHT */}
      <div className="nav-actions">
        <button onClick={() => setDarkMode(!darkMode)}>
          {darkMode ? "☀ Light" : "🌙 Dark"}
        </button>

        <button onClick={handleLogout}>
          Logout
        </button>
      </div>

    </nav>
  );
};

export default Navbar;