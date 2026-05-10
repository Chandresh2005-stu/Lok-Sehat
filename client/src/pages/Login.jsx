import React, { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("patient");
  const [message, setMessage] = useState("");

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post(
        "http://localhost:5000/api/users/login",
        { email, password }
      );

      const user = res.data.user;

      // ✅ Save everything to localStorage
      localStorage.setItem("token", res.data.token);

      localStorage.setItem(
        "user",
        JSON.stringify(user)
      );

      // ✅ IMPORTANT FIX
      localStorage.setItem(
        "contact",
        user.phone
      );

      // ✅ Redirect logic
      if (user.role === "doctor") {
        if (!user.isProfileComplete) {
          navigate("/doctor/profile");
        } else {
          navigate("/docdash");
        }
      } else {
        navigate("/udash");
      }

    } catch (error) {
      setMessage(
        error.response?.data?.message || "❌ Invalid credentials"
      );
    }
  };

  return (
    <div className="simple-login-container">
      <div className="simple-login-card">

        <h2 className="simple-login-title">Lok Sehat</h2>

        <form onSubmit={handleSubmit}>

          <div className="role-section">
            <label>
              <input
                type="radio"
                value="patient"
                checked={role === "patient"}
                onChange={(e) => setRole(e.target.value)}
              />
              Patient
            </label>

            <label>
              <input
                type="radio"
                value="doctor"
                checked={role === "doctor"}
                onChange={(e) => setRole(e.target.value)}
              />
              Doctor
            </label>
          </div>

          <input
            type="email"
            placeholder="Enter Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="simple-input"
          />

          <input
            type="password"
            placeholder="Enter Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            className="simple-input"
          />

          <button type="submit" className="simple-btn">
            Login
          </button>
        </form>

        {message && <p className="simple-error">{message}</p>}

        <p className="simple-footer">
          Don’t have an account?{" "}
          <Link to="/reg" className="simple-link">
            Sign Up
          </Link>
        </p>

      </div>
    </div>
  );
};

export default Login;