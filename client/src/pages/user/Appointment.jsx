import React, { useState } from "react";
import axios from "axios";
import { useLocation, useNavigate } from "react-router-dom";

const Appointment = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const doctor = location.state?.doctor;

  // ✅ Logged-in user
  const user = JSON.parse(localStorage.getItem("user"));

  // 🔥 Redirect if no doctor selected
  if (!doctor) {
    return (
      <div style={{ padding: "20px" }}>
        <h3>No doctor selected</h3>

        <button onClick={() => navigate("/find-doctor")}>
          Go to Find Doctor
        </button>
      </div>
    );
  }

  const [formData, setFormData] = useState({
    // ✅ auto use logged in user
    name: user?.name || "",

    contact: user?.phone || "",

    department:
      doctor?.department ||
      doctor?.speciality ||
      doctor?.specialization ||
      doctor?.dept ||
      "General Medicine",

    doctorId: doctor._id,

    doctorName: doctor.name,

    date: "",

    session: "",

    notes: "",

    // ✅ optional future-safe fields
    patientId: user?._id || "",
    patientEmail: user?.email || "",

    status: "pending",
  });

  const handleChange = (e) =>
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.date) {
      return alert("Please select a date");
    }

    if (!formData.session) {
      return alert("Please select a session");
    }

    try {
      await axios.post(
        "http://localhost:5000/api/appointments",
        formData
      );

      alert("✅ Appointment submitted!");

      navigate("/udash/profile");

    } catch (err) {
      console.log(err.response?.data);

      alert(
        err.response?.data?.message ||
        "Error submitting appointment"
      );
    }
  };

  return (
    <div className="appointment-container">
      <div className="appointment-card">

        <h2 className="title">📅 Book Appointment</h2>

        <p style={{ marginBottom: "10px" }}>
          Booking with <b>Dr. {doctor.name}</b>
        </p>

        <form onSubmit={handleSubmit}>

          <label className="label">Patient Name</label>

          <input
            className="input"
            name="name"
            value={formData.name}
            readOnly
          />

          <label className="label">Contact No.</label>

          <input
            className="input"
            name="contact"
            value={formData.contact}
            readOnly
          />

          <label className="label">Date</label>

          <input
            className="input"
            type="date"
            name="date"
            value={formData.date}
            onChange={handleChange}
            required
          />

          <label className="label">Session</label>

          <div className="time-grid">

            <button
              type="button"
              className={`time-btn ${
                formData.session === "Morning"
                  ? "active"
                  : ""
              }`}
              onClick={() =>
                setFormData({
                  ...formData,
                  session: "Morning",
                })
              }
            >
              Morning (9-12)
            </button>

            <button
              type="button"
              className={`time-btn ${
                formData.session === "Evening"
                  ? "active"
                  : ""
              }`}
              onClick={() =>
                setFormData({
                  ...formData,
                  session: "Evening",
                })
              }
            >
              Evening (4-7)
            </button>

          </div>

          <label className="label">Notes</label>

          <textarea
            className="textarea"
            name="notes"
            value={formData.notes}
            onChange={handleChange}
          />

          <button
            type="submit"
            className="submit-btn"
          >
            Submit
          </button>

        </form>
      </div>
    </div>
  );
};

export default Appointment;