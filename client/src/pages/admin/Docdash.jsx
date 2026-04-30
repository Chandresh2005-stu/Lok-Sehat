import React from "react";
import { Link, Outlet } from "react-router";
import { User, Calendar, ClipboardList, LogOut } from "lucide-react";

const Docdash = () => {
  return (
    <div className="d-flex" style={{ minHeight: "100vh" }}>
      {/* Sidebar */}
      <aside className="sidebar">
        <h3>Lok Sehat 🏥</h3>
        <nav>
          <Link to="/docdash/patient" className="nav-link">
            <User size={18} /> Patients
          </Link>
          <Link to="/docdash/docappo" className="nav-link">
            <Calendar size={18} /> Appointments
          </Link>
          <Link to="/docdash/reports" className="nav-link">
            <ClipboardList size={18} /> Reports
          </Link>
        </nav>
        <Link to="/" className="nav-link mt-4">
          <LogOut size={18} /> Logout
        </Link>
      </aside>

      {/* Main Content */}
      <div className="main-content">
        {/* Topbar */}
        <div className="topbar d-flex justify-content-between align-items-center mb-4">
          <h3>👨‍⚕️ Welcome, Doctor</h3>
          <div className="search-box">
            <input type="text" placeholder="Search patient..." />
          </div>
        </div>

        {/* Cards & Table here ... optional */}
        
        {/* Render child route (Appointments page) */}
        <Outlet />
      </div>
    </div>
  );
};

export default Docdash;
