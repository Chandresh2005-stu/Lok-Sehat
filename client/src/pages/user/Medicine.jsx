import React, { useEffect, useState } from "react";
import axios from "axios";
import "bootstrap/dist/css/bootstrap.min.css";

const Medicine = () => {
  const [search, setSearch] = useState("");
  const [prescriptions, setPrescriptions] = useState([]);

  const patientId = localStorage.getItem("userId");

  useEffect(() => {
    fetchMedicines();
  }, []);

  const fetchMedicines = async () => {
    try {
      const res = await axios.get(
        `http://localhost:5000/api/prescriptions/patient/${patientId}`
      );
      setPrescriptions(res.data);
    } catch (err) {
      console.log("Error fetching medicines:", err);
    }
  };

  // 🔹 Flatten all medicines into one list
  const allMedicines = prescriptions.flatMap((p) => p.medicines || []);

  // 🔹 Filter by search
  const filteredMedicines = allMedicines.filter((med) =>
    med.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="container py-4">
      {/* Header */}
      <h2 className="mb-4 text-center fw-bold text-primary">
        Your Medicines
      </h2>

      {/* Search */}
      <div className="row mb-4">
        <div className="col-md-12">
          <input
            type="text"
            className="form-control"
            placeholder="Search medicines..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      {/* Medicines Grid */}
      <div className="row">
        {filteredMedicines.length === 0 ? (
          <p className="text-center">No medicines found</p>
        ) : (
          filteredMedicines.map((med, index) => (
            <div className="col-md-4 mb-4" key={index}>
              <div
                className="card shadow-lg h-100 border-0"
                style={{
                  background:
                    "linear-gradient(135deg, rgba(138,43,226,0.15), rgba(255,105,180,0.15))",
                  backdropFilter: "blur(6px)",
                  borderRadius: "20px",
                }}
              >
                <div className="card-body d-flex flex-column">
                  {/* Medicine Name */}
                  <h5 className="card-title fw-bold text-primary">
                    {med.name}
                  </h5>

                  {/* Medicine Info */}
                  <p className="card-text flex-grow-1">
                    <strong>Dosage:</strong> {med.dosage} <br />
                    <strong>Frequency:</strong> {med.frequency} <br />
                    <strong>Duration:</strong> {med.duration} <br />
                    <strong>Status:</strong>{" "}
                    <span
                      className={
                        med.status === "active"
                          ? "text-success fw-bold"
                          : "text-secondary fw-bold"
                      }
                    >
                      {med.status}
                    </span>
                  </p>

                  {/* Button */}
                  <button className="btn btn-primary w-100 mt-3">
                    View Details
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default Medicine;