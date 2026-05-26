import React, { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";
import AuthMedicalIllustration from "../components/AuthMedicalIllustration";
import logo from "../assets/logo.jpg";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("patient");
  const [message, setMessage] = useState("");

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post("http://localhost:5000/api/users/login", {
        email,
        password,
      });

      const user = res.data.user;

      localStorage.setItem("token", res.data.token);
      localStorage.setItem("user", JSON.stringify(user));
      localStorage.setItem("contact", user.phone);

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
      setMessage(error.response?.data?.message || "Invalid credentials");
    }
  };

  return (
    <main className="auth-page">
      <section className="auth-shell auth-shell-login">
        <div className="auth-visual-panel">
          <div className="auth-visual-frame">
            <AuthMedicalIllustration />
          </div>
        </div>

        <div className="auth-form-panel">
          <div className="auth-brand">
            <img src={logo} alt="Lok Sehat logo" className="auth-logo" />
          </div>

          <div className="auth-heading">
            <h2>Welcome back</h2>
            <p>Please enter your account details to continue.</p>
          </div>

          <form onSubmit={handleSubmit} className="auth-form">
            <div className="auth-role-group" aria-label="Select role">
              <label
                className={`auth-role-option ${
                  role === "patient" ? "active" : ""
                }`}
              >
                <input
                  type="radio"
                  value="patient"
                  checked={role === "patient"}
                  onChange={(e) => setRole(e.target.value)}
                />
                Patient
              </label>

              <label
                className={`auth-role-option ${
                  role === "doctor" ? "active" : ""
                }`}
              >
                <input
                  type="radio"
                  value="doctor"
                  checked={role === "doctor"}
                  onChange={(e) => setRole(e.target.value)}
                />
                Doctor
              </label>
            </div>

            <label className="auth-field">
              <span>Email address</span>
              <input
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </label>

            <label className="auth-field">
              <span>Password</span>
              <input
                type="password"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </label>

            <button type="submit" className="auth-submit">
              Login
            </button>
          </form>

          {message && <p className="auth-message">{message}</p>}

          <p className="auth-footer">
            Don't have an account?{" "}
            <Link to="/reg" className="auth-link">
              Sign up
            </Link>
          </p>
        </div>
      </section>
    </main>
  );
};

export default Login;
