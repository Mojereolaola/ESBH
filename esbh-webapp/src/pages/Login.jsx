import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { auth } from "../firebase";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
} from "firebase/auth";

export default function Login() {
  const navigate = useNavigate();

  const [isLogin, setIsLogin] = useState(true);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");

  
  const handleLogin = async () => {
    try {
      await signInWithEmailAndPassword(auth, email, password);
      alert("Login successfully ✅");
               navigate("/dashboard");
    } catch (error) {
      alert(error.message);
      console.log(error);
    }
  };

  const handleSignup = async () => {
    try {
      await createUserWithEmailAndPassword(auth, email, password);
      alert("Account created 🎉");
      setIsLogin(true); 
                navigate("/dashboard");
    } catch (error) {
      alert(error.message);
      console.log(error);
    }
  };

  return (
    <div className="login-page">
      <div className="login-container">

        <h1>EOLA STARR BEAUTY HOME</h1>

        {isLogin ? (
          <div className="form">

            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />

            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />

            <button onClick={handleLogin}>Login</button>

            <p className="switch-text">
              Don't have an account?{" "}
              <span onClick={() => setIsLogin(false)}>
                Sign Up
              </span>
            </p>

          </div>

        ) : (
        
          <div className="form">

            <input
              type="text"
              placeholder="Full Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />

            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />

            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />

            <button onClick={handleSignup}>Sign Up</button>

            <p className="switch-text">
              Already have an account?{" "}
              <span onClick={() => setIsLogin(true)}>
                Back to Login
              </span>
            </p>

          </div>
        )}

      </div>

    </div>
  );
}