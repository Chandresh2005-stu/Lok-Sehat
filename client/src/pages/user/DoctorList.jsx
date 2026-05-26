import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";

const DoctorList = () => {
  const { specialization } = useParams();
  const navigate = useNavigate();
  const decodedSpecialization = decodeURIComponent(specialization);

  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDoctors = async () => {
      try {
        const res = await axios.get(
          `http://localhost:5000/api/users/doctors?specialization=${decodedSpecialization}`
        );
        setDoctors(res.data);
      } catch (error) {
        console.error("Error fetching doctors", error);
      } finally {
        setLoading(false);
      }
    };

    fetchDoctors();
  }, [decodedSpecialization]);

  return (
    <div className="doclist-container">
      <h2 className="doclist-title">{decodedSpecialization} Specialists</h2>

      {loading && <p className="center-text">Loading doctors...</p>}

      {!loading && doctors.length === 0 && (
        <p className="center-text">No doctors found</p>
      )}

      <div className="doclist-grid">
        {doctors.map((doc) => (
          <div key={doc._id} className="doc-card">
            <div className="doc-avatar">Dr</div>

            <h4>{doc.name}</h4>
            <p className="doc-spec">{doc.specialization}</p>

            <p>
              <strong>Hospital:</strong> {doc.hospital}
            </p>
            <p>
              <strong>Experience:</strong> {doc.experience} yrs
            </p>
            <p>
              <strong>Fees:</strong> Rs. {doc.fees}
            </p>

            <button
              className="doc-btn"
              onClick={() =>
                navigate("/udash/appo", {
                  state: { doctor: doc },
                })
              }
            >
              Book Appointment
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default DoctorList;
