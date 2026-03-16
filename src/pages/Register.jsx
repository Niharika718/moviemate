import { useState } from "react";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { auth } from "../firebase";
import { useNavigate } from "react-router-dom";
import './Auth.css'

const Register = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
 const [confirmPassword, setConfirmPassword] = useState("");

  const navigate = useNavigate();

  const handleRegister = async () => {

      if (password !== confirmPassword) {
      alert("Passwords do not match");
      return;
    }

    try {
      await createUserWithEmailAndPassword(auth, email, password);
      alert("Account Registered Successfully");

      // ✅ Redirect to login
      navigate("/profile-setup");

    } catch (error) {
      console.log(error.message)
      alert(error.message);
    }
  };

return (
  <div className="auth-container">
    <h2>Sign Up</h2>

    <input
      type="email"
      placeholder="Email"
      onChange={(e) => setEmail(e.target.value)}
    />

    <input
      type="password"
      placeholder="Password"
      onChange={(e) => setPassword(e.target.value)}
    />

    <input
      type="password"
      placeholder="Confirm Password"
      onChange={(e) => setConfirmPassword(e.target.value)}
    />

    <button onClick={handleRegister} style={{}}>
      Sign Up
    </button>
  </div>
);

};

export default Register;