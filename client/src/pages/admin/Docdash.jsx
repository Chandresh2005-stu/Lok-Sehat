import React from "react";
import { NavLink, Outlet } from "react-router-dom";
import {
  Calendar,
  ClipboardList,
  Hospital,
  IndianRupee,
  LogOut,
  Search,
  Stethoscope,
  User,
} from "lucide-react";

const getInitials = (name = "Doctor") =>
  name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join("") || "DR";

const Docdash = () => {
  const doctor = JSON.parse(localStorage.getItem("user") || "{}");
  const doctorName = doctor?.name || "Doctor";
  const specialization = doctor?.specialization || "Profile pending";
  const hospital = doctor?.hospital || "Add hospital details";
  const experience = doctor?.experience ? `${doctor.experience} yrs` : "Experience";
  const fees = doctor?.fees ? `Rs. ${doctor.fees}` : "Fees";

  return (
    <div className="dashboard-shell">
      <aside className="sidebar">
        <div className="sidebar-brand">
          <span className="sidebar-brand-mark">LS</span>
          <div>
            <strong>Lok Sehat</strong>
            <small>Doctor Console</small>
          </div>
        </div>

        <nav className="sidebar-nav">
          <NavLink to="/docdash/patient" className="nav-link">
            <User size={18} /> Patients
          </NavLink>
          <NavLink to="/docdash/docappo" className="nav-link">
            <Calendar size={18} /> Appointments
          </NavLink>
          <NavLink to="/docdash/reports" className="nav-link">
            <ClipboardList size={18} /> Reports
          </NavLink>
        </nav>

        <NavLink to="/" className="nav-link nav-link-logout">
          <LogOut size={18} /> Logout
        </NavLink>
      </aside>

      <div className="main-content">
        <header className="topbar">
          <div className="topbar-title">
            <span className="topbar-icon">
              <Stethoscope size={20} />
            </span>
            <div>
              <h3>Doctor Dashboard</h3>
              <p>Welcome back, Dr. {doctorName}</p>
            </div>
          </div>

          <div className="topbar-actions">
            <label className="search-box">
              <Search size={17} />
              <input type="text" placeholder="Search patient..." />
            </label>

            <details className="profile-menu">
              <summary className="profile-trigger" aria-label="Open profile">
                <span className="doctor-avatar">{getInitials(doctorName)}</span>
              </summary>

              <div className="profile-dropdown">
                <div className="profile-dropdown-header">
                  <div className="doctor-avatar">{getInitials(doctorName)}</div>
                  <div>
                    <strong>Dr. {doctorName}</strong>
                    <span>{specialization}</span>
                  </div>
                </div>

                <div className="profile-detail-list">
                  <div>
                    <small>Email</small>
                    <strong>{doctor?.email || "Not added"}</strong>
                  </div>
                  <div>
                    <small>Phone</small>
                    <strong>{doctor?.phone || "Not added"}</strong>
                  </div>
                  <div>
                    <small>Specialization</small>
                    <strong>{specialization}</strong>
                  </div>
                  <div>
                    <small>
                      <Hospital size={13} /> Hospital
                    </small>
                    <strong>{hospital}</strong>
                  </div>
                  <div>
                    <small>Experience</small>
                    <strong>{experience}</strong>
                  </div>
                  <div>
                    <small>
                      <IndianRupee size={13} /> Fees
                    </small>
                    <strong>{fees}</strong>
                  </div>
                </div>
              </div>
            </details>
          </div>
        </header>

        <div className="content-area">
          <Outlet />
        </div>
      </div>
    </div>
  );
};

export default Docdash;
