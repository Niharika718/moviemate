import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { auth, db } from "../firebase";
import { doc, setDoc } from "firebase/firestore";

const Preferences = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const profileData = location.state;

  const [genres, setGenres] = useState("");
  const [actors, setActors] = useState("");

  const saveProfile = async () => {
    const user = auth.currentUser;

    if (!user) return;

    try {
      await setDoc(doc(db, "profiles", user.uid), {
        name: profileData.name,
        age: profileData.age,
        gender: profileData.gender,
        genres,
        actors
      });

      alert("Profile saved successfully!");
      navigate("/home");

    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="profile-container">
      <h2>Movie Preferences</h2>

      <input
        type="text"
        placeholder="Favorite Genres (Action, Comedy...)"
        onChange={(e) => setGenres(e.target.value)}
      />

      <input
        type="text"
        placeholder="Favorite Actors / Directors"
        onChange={(e) => setActors(e.target.value)}
      />

      {/* ✅ BUTTON IS CORRECT HERE */}
      <button onClick={saveProfile}>Save Profile</button>

    </div>
  );
};

export default Preferences;