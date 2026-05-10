import React, { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";

const Registration = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
    role: "patient"
  });

  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (formData.password !== formData.confirmPassword) {
      setMessage("❌ Passwords do not match");
      return;
    }

    try {
      const res = await axios.post(
        "http://localhost:5000/api/users/auth",
        formData
      );

      const user = res.data.user;

      localStorage.setItem("token", res.data.token);

localStorage.setItem(
  "user",
  JSON.stringify(user)
);

localStorage.setItem(
  "contact",
  user.phone
);
      setMessage("✅ Registered & Logged in");

      // ✅ FIXED REDIRECT LOGIC
      if (user.role === "doctor") {
        if (!user.isProfileComplete) {
          navigate("/doctor/profile"); // 🔥 go to profile page
        } else {
          navigate("/docdash");
        }
      } else {
        navigate("/udash");
      }

    } catch (error) {
      setMessage(error.response?.data?.message || "❌ Error registering");
    }
  };

  return (
    <div className="register-container">
      <div className="register-card">
        <h2 className="register-title">Lok Sehat</h2>
        <p className="register-subtitle">Create your account to continue</p>

        {message && <p className="register-message">{message}</p>}

        <form onSubmit={handleSubmit} className="register-form">

          {/* Role Selection */}
          <div style={{ marginBottom: "15px" }}>
            <label>
              <input
                type="radio"
                name="role"
                value="patient"
                checked={formData.role === "patient"}
                onChange={handleChange}
              />
              Patient
            </label>

            <label style={{ marginLeft: "20px" }}>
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

          <div className="form-group">
            <label>Full Name</label>
            <input
              type="text"
              name="name"
              placeholder="John Doe"
              value={formData.name}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Email Address</label>
            <input
              type="email"
              name="email"
              placeholder="you@example.com"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Phone Number</label>
            <input
              type="tel"
              name="phone"
              placeholder="+91 9876543210"
              value={formData.phone}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Password</label>
            <input
              type="password"
              name="password"
              placeholder="********"
              value={formData.password}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Confirm Password</label>
            <input
              type="password"
              name="confirmPassword"
              placeholder="********"
              value={formData.confirmPassword}
              onChange={handleChange}
              required
            />
          </div>

          <button type="submit" className="register-button">
            Create Account
          </button>
        </form>

        <p className="register-footer">
          Already have an account?{" "}
          <Link to="/" className="login-link">
            Login here
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Registration;