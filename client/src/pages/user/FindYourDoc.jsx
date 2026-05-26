import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";

const categories = [
  "General Physician",
  "Cardiologist",
  "Dermatologist",
  "Pediatrician",
  "Orthopedic",
  "Gynecologist",
  "Neurologist",
  "Psychiatrist",
  "ENT Specialist",
  "Dentist",
];

export default function FindDoctor() {
  const [selectedCategory, setSelectedCategory] = useState("");
  const navigate = useNavigate();

  return (
    <div className="find-wrapper">
      <h2 className="find-heading">Find Your Doctor</h2>
      <p className="find-subtext">
        Choose a specialization to explore available doctors.
      </p>

      <div className="find-grid">
        {categories.map((cat) => (
          <div
            key={cat}
            className={`find-card ${selectedCategory === cat ? "active" : ""}`}
            onClick={() => {
              setSelectedCategory(cat);
              navigate(`/finddoc/${encodeURIComponent(cat)}`);
            }}
          >
            <div className="find-icon">+</div>
            <h5>{cat}</h5>
            <p>Find trusted {cat.toLowerCase()} near you.</p>
          </div>
        ))}
      </div>

      {selectedCategory && (
        <div className="selected-box">
          <h4>Showing doctors for:</h4>
          <span>{selectedCategory}</span>
        </div>
      )}
    </div>
  );
}
