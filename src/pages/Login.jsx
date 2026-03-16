import { useState } from "react";
import { signInWithEmailAndPassword, signInWithPopup } from "firebase/auth";
import { auth, googleProvider } from "../firebase";
import { Link, useNavigate } from "react-router-dom";
import './Auth.css';

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  // Existing Email/Password Login
  const handleLogin = async () => {
    try {
      await signInWithEmailAndPassword(auth, email, password);
      navigate("/home");
    } catch (error) {
      alert(error.message);
    }
  };

  // New Google Login
  const handleGoogleLogin = async () => {
    try {
      const result = await signInWithPopup(auth, googleProvider);
      console.log(result.user);
      alert("Google Login Successful");
      navigate("/home"); // Navigate after successful login
    } catch (error) {
      console.log(error);
      alert(error.message);
    }
  };

  return (
    <div className="auth-container">
      <center><h2>Login</h2></center>

      {/* Email/Password Login */}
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

      <button 
        onClick={handleLogin} 
        style={{backgroundColor:'rgb(15, 93, 156)'}}
      >
        Login
      </button>

      {/* Google Login Button */}
      <button 
        onClick={handleGoogleLogin} 
        style={{backgroundColor:'#0d10b8', color:'white', marginTop:'10px'}}
      >
        Login with Google
      </button>

      <p>
        <Link to="/forgot-password" style={{color:'white'}}>Forgot Password?</Link>
      </p>
    </div>
  );
};

export default Login;