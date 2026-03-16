import { useState } from "react";
import Register from "./Register";
import Login from "./Login";

const Auth = () => {
  const [isLogin, setIsLogin] = useState(false);

  return (
   <div style={{ textAlign: "center", marginTop: "50px" }}>
  
  <div
    style={{
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      gap: "15px"
    }}
  >
    <button onClick={() => setIsLogin(false)}>
      Register
    </button>

    <button onClick={() => setIsLogin(true)}>
      Login
    </button>
  </div>

  {isLogin ? <Login /> : <Register />}

</div>
  );
};

export default Auth;