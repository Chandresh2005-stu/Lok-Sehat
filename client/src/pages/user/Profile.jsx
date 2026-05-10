import React, { useEffect, useState } from "react";
import axios from "axios";

const Profile = () => {
  const [appointments, setAppointments] = useState([]);

  const user = JSON.parse(localStorage.getItem("user"));

  const patientId = user?._id;

  const fetchAppointments = async () => {
    try {
      if (!patientId) {
        console.log("No patient ID found");
        return;
      }

      const res = await axios.get(
        `http://localhost:5000/api/appointments/patient/${patientId}`
      );

      console.log(res.data);

      setAppointments(res.data);

    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchAppointments();

  }, [patientId]);

  const getStatusText = (status) => {
    switch (status?.toLowerCase()) {
      case "pending":
        return "⏳ Pending";

      case "confirmed":
        return "✅ Confirmed";

      case "rejected":
        return "❌ Rejected";

      case "completed":
        return "🏥 Attended";

      case "cancelled":
        return "🚫 Cancelled";

      default:
        return status;
    }
  };

  return (
    <div className="p-4">
      <h2>Patient Dashboard</h2>

      <table className="table">
        <thead className="table-primary">
          <tr>
            <th>S No</th>
            <th>Patient</th>
            <th>Date</th>
            <th>Department</th>
            <th>Time</th>
            <th>Status</th>
          </tr>
        </thead>

        <tbody>
          {appointments.length > 0 ? (
            appointments.map((a, i) => (
              <tr key={a._id}>
                <td>{i + 1}</td>
                <td>{a.name}</td>
                <td>{a.date}</td>
                <td>{a.department}</td>
                <td>{a.session || "-"}</td>
                <td>{getStatusText(a.status)}</td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="6" className="text-center">
                No appointments yet
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default Profile;