import { Routes, Route, Navigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { onAuthStateChanged } from "firebase/auth";
import { auth } from "./firebase";

import Movies from "./pages/Movies";
import MovieDetails from "./pages/MovieDetails";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Test from "./Test";
import Auth from "./pages/Auth";
import Watchlist from "./pages/Watchlist";
import Profile from "./pages/Profile";
import Trending from "./pages/Trending";
import Genres from "./pages/Genres";
import Search from "./pages/Search";
import TopRated from "./pages/TopRated";
import ForgotPassword from "./pages/ForgotPassword";
import ProfileSetup from "./pages/ProfileSetup";
import Preferences from "./pages/Preferences";


const ProtectedRoute = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setUser(user);
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  if (loading) return <h2>Loading...</h2>;

  if (!user) return <Navigate to="/login" />;

  return children;
};

function App() {
  return (
    <Routes>
      <Route path="/" element={<Auth />} />
      <Route path="/login" element={<Login />} />
      <Route path="/forgot-password" element={<ForgotPassword />} />

      {/* 🔐 Protected Routes */}
      <Route path="/profile-setup" element={<ProfileSetup />} />
      <Route path="/preferences" element={<Preferences />} />
      <Route
        path="/home"
        element={
          <ProtectedRoute>
            <Movies />
          </ProtectedRoute>
        }
      />
<Route path="/profile" element={<Profile />} />
      <Route
        path="/movie/:id"
        element={
          <ProtectedRoute>
            <MovieDetails />
          </ProtectedRoute>
        }
      />

      <Route path="/test" element={<Test />} />
      <Route path="/toprated" element={<TopRated />} />
      <Route path="/trending" element={<Trending />} />
      <Route path="/genres" element={<Genres />} />
      <Route
        path="/watchlist"
        element={
          <ProtectedRoute>
            <Watchlist />
          </ProtectedRoute>
        }
      />
      <Route path="/search" element={<Search />} />
      <Route path="/profile" element={<Profile />} />
    </Routes>
  );
}

export default App;