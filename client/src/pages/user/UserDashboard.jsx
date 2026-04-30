import React from "react";
import { Link, Outlet } from "react-router-dom"; // ✅ FIXED
import logo from "../../assets/logo.jpg";

const UserDashboard = () => {
  return (
    <div className="d-flex">
      {/* Sidebar */}
      <div className="sidebar p-3">
        <h3 className="mb-4 d-flex align-items-center">
          <i className="fa-solid fa-stethoscope text-primary me-2"></i> Lok Sehat
        </h3>

        <ul className="nav flex-column">

          <li className="nav-item">
            <Link to="profile" className="nav-link">
              <i className="fas fa-home me-2"></i> Profile
            </Link>
          </li>

          {/* ❌ REMOVED Appointment */}
          {/* ✅ FIXED FIND DOCTOR */}
          <li className="nav-item">
            <Link to="records" className="nav-link">
              <i className="fas fa-user-md me-2"></i> Find Doctor
            </Link>
          </li>


          <li className="nav-item">
            <Link to="med" className="nav-link">
              <i className="fas fa-pills me-2"></i> Medicine
            </Link>
          </li>

          
          {/* <li className="nav-item">
            <Link to="records" className="nav-link">
              <i className="fas fa-file-medical me-2"></i> Records
            </Link>
          </li> */}

          <li className="nav-item">
            <Link to="support" className="nav-link">
              <i className="fas fa-headset me-2"></i> Support
            </Link>
          </li>

          <li className="nav-item">
            <Link to="assist" className="nav-link">
              <i className="fa-solid fa-desktop me-2"></i> AI Assistance
            </Link>
          </li>

          <li className="nav-item">
            <Link to="/" className="nav-link">
              <i className="fas fa-sign-out-alt me-2"></i> Log Out
            </Link>
          </li>

        </ul>
      </div>

      {/* Main Content */}
      <div className="main-content flex-grow-1">

        {/* Topbar */}
        <div className="topbar d-flex justify-content-between align-items-center p-3">
          <h3 className="mb-0 fw-bold">Welcome, Patient 👋</h3>

          <div className="d-flex align-items-center gap-3">
            <input
              type="text"
              className="form-control"
              placeholder="Search..."
              style={{ width: "200px" }}
            />

            <button className="btn btn-outline-primary">
              <i className="fas fa-bell"></i>
            </button>

            <img
              src={logo}
              alt="User"
              className="rounded-circle border"
              style={{ width: "60px", height: "60px", objectFit: "cover" }}
            />
          </div>
        </div>

        {/* Content */}
        <div className="p-4">
          <Outlet />
        </div>

      </div>
    </div>
  );
};

export default UserDashboard;