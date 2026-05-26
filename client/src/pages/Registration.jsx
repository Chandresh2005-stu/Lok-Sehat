import React, { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";
import AuthMedicalIllustration from "../components/AuthMedicalIllustration";
import logo from "../assets/logo.jpg";

const Registration = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
    role: "patient",
  });

  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (formData.password !== formData.confirmPassword) {
      setMessage("Passwords do not match");
      return;
    }

    try {
      const res = await axios.post(
        "http://localhost:5000/api/users/auth",
        formData
      );

      const user = res.data.user;

      localStorage.setItem("token", res.data.token);
      localStorage.setItem("user", JSON.stringify(user));
      localStorage.setItem("contact", user.phone);
      setMessage("Registered and logged in");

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
      setMessage(error.response?.data?.message || "Error registering");
    }
  };

  return (
    <main className="auth-page">
      <section className="auth-shell auth-shell-register">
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
            <h2>Create account</h2>
            <p>Join Lok Sehat and continue to your healthcare dashboard.</p>
          </div>

          {message && <p className="auth-message">{message}</p>}

          <form onSubmit={handleSubmit} className="auth-form">
            <div className="auth-role-group" aria-label="Select role">
              <label
                className={`auth-role-option ${
                  formData.role === "patient" ? "active" : ""
                }`}
              >
                <input
                  type="radio"
                  name="role"
                  value="patient"
                  checked={formData.role === "patient"}
                  onChange={handleChange}
                />
                Patient
              </label>

              <label
                className={`auth-role-option ${
                  formData.role === "doctor" ? "active" : ""
                }`}
              >
                <input
                  type="radio"
                  name="role"
                  value="doctor"
                  checked={formData.role === "doctor"}
                  onChange={handleChange}
                />
                Doctor
              </label>
            </div>

            <div className="auth-grid">
              <label className="auth-field">
                <span>Full name</span>
                <input
                  type="text"
                  name="name"
                  placeholder="John Doe"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </label>

              <label className="auth-field">
                <span>Phone number</span>
                <input
                  type="tel"
                  name="phone"
                  placeholder="+91 9876543210"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                />
              </label>
            </div>

            <label className="auth-field">
              <span>Email address</span>
              <input
                type="email"
                name="email"
                placeholder="you@example.com"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </label>

            <div className="auth-grid">
              <label className="auth-field">
                <span>Password</span>
                <input
                  type="password"
                  name="password"
                  placeholder="Create password"
                  value={formData.password}
                  onChange={handleChange}
                  required
                />
              </label>

              <label className="auth-field">
                <span>Confirm password</span>
                <input
                  type="password"
                  name="confirmPassword"
                  placeholder="Confirm password"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  required
                />
              </label>
            </div>

            <button type="submit" className="auth-submit">
              Create account
            </button>
          </form>

          <p className="auth-footer">
            Already have an account?{" "}
            <Link to="/" className="auth-link">
              Login
            </Link>
          </p>
        </div>
      </section>
    </main>
  );
};

export default Registration;
