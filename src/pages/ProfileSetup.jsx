import { useState } from "react";
import { useNavigate } from "react-router-dom";
import './ProfileSetup.css'
const ProfileSetup = () => {
  const navigate = useNavigate();

  const [profile, setProfile] = useState({
    name: "",
    age: "",
    gender: "",
    photo: null
  });

  // handle text inputs
  const handleChange = (e) => {
    setProfile({
      ...profile,
      [e.target.name]: e.target.value
    });
  };

  // handle photo upload
  const handlePhoto = (e) => {
    const file = e.target.files[0];

    setProfile({
      ...profile,
      photo: file
    });
  };

  // go to preferences page
  const nextPage = () => {
    if (!profile.name || !profile.age || !profile.gender) {
      alert("Please fill all fields");
      return;
    }

    navigate("/preferences", { state: profile });
  };

  return (
    <div className="profile-container">
      <h2>Profile Information</h2>

      <input
        type="text"
        name="name"
        placeholder="Name"
        value={profile.name}
        onChange={handleChange}
      />

      <input
        type="number"
        name="age"
        placeholder="Age"
        value={profile.age}
        onChange={handleChange}
      />

      <select
        name="gender"
        value={profile.gender}
        onChange={handleChange}
      >
        <option value="">Select Gender</option>
        <option value="Male">Male</option>
        <option value="Female">Female</option>
        <option value="Other">Other</option>
      </select>

      <input type="file" accept="image/*" onChange={handlePhoto} />

      <button onClick={nextPage}>Next</button>
    </div>
  );
};

export default ProfileSetup;