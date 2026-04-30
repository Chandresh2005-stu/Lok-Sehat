import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const DocProfile = () => {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    specialization: "",
    experience: "",
    hospital: "",
    fees: "",
  });

  const [message, setMessage] = useState("");

  const user = JSON.parse(localStorage.getItem("user"));

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await axios.post(
        "http://localhost:5000/api/users/update-doctor-profile",
        {
          userId: user._id,
          ...form,
        }
      );

      const updatedUser = {
        ...user,
        ...form,
        isProfileComplete: true,
      };

      localStorage.setItem("user", JSON.stringify(updatedUser));

      navigate("/docdash");

    } catch (error) {
      setMessage("❌ Error saving profile");
    }
  };

  return (
    <div className="doc-container">
      <div className="doc-card">

        <h2 className="doc-title">Complete Your Profile</h2>
        <p className="doc-subtitle">Add your professional details</p>

        <form onSubmit={handleSubmit} className="doc-form">

          <div className="doc-group">
            <label>Specialization</label>
            <select
  name="specialization"
  value={form.specialization}
  onChange={handleChange}
  required
  className="doc-select"
>
  <option value="">Select Specialization</option>
  <option value="General Physician">General Physician</option>
  <option value="Cardiologist">Cardiologist</option>
  <option value="Dermatologist">Dermatologist</option>
  <option value="Pediatrician">Pediatrician</option>
  <option value="Orthopedic">Orthopedic</option>
  <option value="Gynecologist">Gynecologist</option>
  <option value="Neurologist">Neurologist</option>
  <option value="Psychiatrist">Psychiatrist</option>
  <option value="ENT Specialist">ENT Specialist</option>
  <option value="Dentist">Dentist</option>
</select>
          </div>

          <div className="doc-group">
            <label>Experience (years)</label>
            <input
              type="number"
              name="experience"
              value={form.experience}
              onChange={handleChange}
              required
            />
          </div>

          <div className="doc-group">
            <label>Hospital</label>
            <input
              type="text"
              name="hospital"
              value={form.hospital}
              onChange={handleChange}
              required
            />
          </div>

          <div className="doc-group">
            <label>Consultation Fees</label>
            <input
              type="number"
              name="fees"
              value={form.fees}
              onChange={handleChange}
              required
            />
          </div>

          <button type="submit" className="doc-btn">
            Save & Continue
          </button>

        </form>

        {message && <p className="doc-error">{message}</p>}

      </div>
    </div>
  );
};

export default DocProfile;