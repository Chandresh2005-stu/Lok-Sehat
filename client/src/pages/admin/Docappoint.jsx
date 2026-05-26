import React, { useState } from "react";

const Docappoint = () => {
  const [selectedTime, setSelectedTime] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Appointment scheduled successfully!");
  };

  return (
    <div className="appointment-container">
      <div className="appointment-card">
        <h2 className="title">Schedule Appointment</h2>

        <form onSubmit={handleSubmit}>
          <label className="label">Patient Name</label>
          <input
            type="text"
            className="input"
            placeholder="Enter patient name"
            required
          />

          <label className="label">Department</label>
          <select className="input" required>
            <option value="">Select Department</option>
            <option value="cardiology">Cardiology</option>
            <option value="neurology">Neurology</option>
            <option value="orthopedics">Orthopedics</option>
            <option value="general">General Medicine</option>
          </select>

          <label className="label">Date</label>
          <input type="date" className="input" required />

          <label className="label">Available Time Slots</label>
          <div className="time-grid">
            {[
              "09:00 AM",
              "10:30 AM",
              "12:00 PM",
              "02:00 PM",
              "03:30 PM",
              "05:00 PM",
            ].map((time) => (
              <button
                key={time}
                type="button"
                className={`time-btn ${selectedTime === time ? "active" : ""}`}
                onClick={() => setSelectedTime(time)}
              >
                {time}
              </button>
            ))}
          </div>

          <label className="label">Notes</label>
          <textarea
            className="textarea"
            placeholder="Enter additional notes..."
          />

          <button type="submit" className="submit-btn">
            Confirm Appointment
          </button>
        </form>
      </div>
    </div>
  );
};

export default Docappoint;
