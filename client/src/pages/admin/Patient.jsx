import React, { useEffect, useState } from "react";
import axios from "axios";

const Patient = () => {
  const [patients, setPatients] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [selectedPatient, setSelectedPatient] = useState(null);
  const [selectedTime, setSelectedTime] = useState("");

  const fetchAppointments = async () => {
    try {
      const res = await axios.get(
        "http://localhost:5000/api/appointments"
      );

      setPatients(res.data);

    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchAppointments();
  }, []);

  const handleConfirmClick = (patient) => {
    setSelectedPatient(patient);
    setSelectedTime(patient.session || "");
    setShowModal(true);
  };

  const handleTimeClick = (time) => {
    setSelectedTime(time);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!selectedTime) {
      return alert("Please select a time slot!");
    }

    try {
      await axios.put(
        `http://localhost:5000/api/appointments/${selectedPatient._id}/confirm`,
        {
          session: selectedTime,
        }
      );

      alert(
        `✅ Appointment confirmed for ${selectedPatient.name}`
      );

      setShowModal(false);
      setSelectedPatient(null);
      setSelectedTime("");

      fetchAppointments();

    } catch (err) {
      console.error(err);
      alert("❌ Failed to confirm appointment");
    }
  };

  return (
    <div className="appointment-container">
      <div className="appointment-card">

        <h2 className="title">🧾 Patient Details</h2>

        <table className="table">
          <thead>
            <tr className="table-primary">
              <th>Name</th>
              <th>Contact</th>
              <th>Department</th>
              <th>Date</th>
              <th>Session</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {patients.map((p) => (
              <tr key={p._id}>
                <td>{p.name}</td>
                <td>{p.contact}</td>
                <td>{p.department}</td>
                <td>{p.date}</td>

                <td>{p.session || "-"}</td>

                <td>{p.status || "pending"}</td>

                <td>
                  {p.status !== "confirmed" ? (
                    <button
                      className="submit-btn"
                      onClick={() => handleConfirmClick(p)}
                    >
                      Confirm
                    </button>
                  ) : (
                    "Confirmed"
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>

      </div>

      {showModal && (
        <div className="modal-overlay">
          <div className="modal-content">

            <h2 className="title">📅 Confirm Appointment</h2>

            <p>
              <strong>Patient:</strong>{" "}
              {selectedPatient.name}
            </p>

            <p>
              <strong>Date:</strong>{" "}
              {selectedPatient.date}
            </p>

            <p>
              <strong>Department:</strong>{" "}
              {selectedPatient.department}
            </p>

            <label>Select Time Slot:</label>

            <div className="time-grid">
              {[
                "09:00 AM",
                "10:00 AM",
                "11:00 AM",
                "12:00 PM",
                "04:00 PM",
                "05:00 PM",
                "06:00 PM",
                "07:00 PM",
              ].map((time) => (
                <button
                  key={time}
                  type="button"
                  className={`time-btn ${
                    selectedTime === time ? "active" : ""
                  }`}
                  onClick={() => handleTimeClick(time)}
                >
                  {time}
                </button>
              ))}
            </div>

            <button
              className="submit-btn"
              onClick={handleSubmit}
            >
              Confirm
            </button>

            <button
              className="submit-btn"
              style={{
                background: "#ccc",
                color: "#000",
                marginTop: "10px",
              }}
              onClick={() => setShowModal(false)}
            >
              Cancel
            </button>

          </div>
        </div>
      )}
    </div>
  );
};

export default Patient;