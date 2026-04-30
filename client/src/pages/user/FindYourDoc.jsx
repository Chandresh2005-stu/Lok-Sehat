import React, { useState } from "react";
import { useNavigate } from "react-router-dom"; // ✅ IMPORTANT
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
  const navigate = useNavigate(); // ✅ IMPORTANT

  return (
    <div className="find-wrapper">

      {/* Header */}
      <h2 className="find-heading">Find Your Doctor</h2>
      <p className="find-subtext">
        Choose a specialization to explore available doctors
      </p>

      {/* Cards Grid */}
      <div className="find-grid">
        {categories.map((cat, index) => (
          <div
            key={index}
            className={`find-card ${selectedCategory === cat ? "active" : ""}`}
            onClick={() => {
              setSelectedCategory(cat); // optional highlight
              navigate(`/finddoc/${encodeURIComponent(cat)}`); // ✅ navigation
            }}
          >
            <div className="find-icon">🩺</div>
            <h5>{cat}</h5>
            <p>Best {cat.toLowerCase()} near you</p>
          </div>
        ))}
      </div>

      {/* Selected Info (optional UI) */}
      {selectedCategory && (
        <div className="selected-box">
          <h4>Showing doctors for:</h4>
          <span>{selectedCategory}</span>
        </div>
      )}

    </div>
  );
}