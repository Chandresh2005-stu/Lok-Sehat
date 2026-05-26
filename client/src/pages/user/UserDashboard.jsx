import React from "react";
import { NavLink, Outlet } from "react-router-dom";
import {
  Bot,
  Headphones,
  Home,
  LogOut,
  Pill,
  Search,
  Stethoscope,
  UserRound,
} from "lucide-react";

const getInitials = (name = "Patient") =>
  name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join("") || "PT";

const UserDashboard = () => {
  const user = JSON.parse(localStorage.getItem("user") || "{}");
  const patientName = user?.name || "Patient";

  return (
    <div className="dashboard-shell">
      <aside className="sidebar">
        <div className="sidebar-brand">
          <span className="sidebar-brand-mark">LS</span>
          <div>
            <strong>Lok Sehat</strong>
            <small>Patient Portal</small>
          </div>
        </div>

        <nav className="sidebar-nav">
          <NavLink to="profile" className="nav-link">
            <Home size={18} /> Profile
          </NavLink>
          <NavLink to="records" className="nav-link">
            <Stethoscope size={18} /> Find Doctor
          </NavLink>
          <NavLink to="med" className="nav-link">
            <Pill size={18} /> Medicine
          </NavLink>
          <NavLink to="support" className="nav-link">
            <Headphones size={18} /> Support
          </NavLink>
          <NavLink to="assist" className="nav-link">
            <Bot size={18} /> AI Assistance
          </NavLink>
        </nav>

        <NavLink to="/" className="nav-link nav-link-logout">
          <LogOut size={18} /> Log Out
        </NavLink>
      </aside>

      <div className="main-content">
        <header className="topbar">
          <div className="topbar-title">
            <span className="topbar-icon">
              <UserRound size={20} />
            </span>
            <div>
              <h3>Patient Dashboard</h3>
              <p>Welcome back, {patientName}</p>
            </div>
          </div>

          <div className="topbar-actions">
            <label className="search-box">
              <Search size={17} />
              <input type="text" placeholder="Search..." />
            </label>

            <details className="profile-menu">
              <summary className="profile-trigger" aria-label="Open profile">
                <span className="doctor-avatar">{getInitials(patientName)}</span>
              </summary>

              <div className="profile-dropdown">
                <div className="profile-dropdown-header">
                  <div className="doctor-avatar">{getInitials(patientName)}</div>
                  <div>
                    <strong>{patientName}</strong>
                    <span>Lok Sehat member</span>
                  </div>
                </div>

                <div className="profile-detail-list">
                  <div>
                    <small>Email</small>
                    <strong>{user?.email || "Not added"}</strong>
                  </div>
                  <div>
                    <small>Phone</small>
                    <strong>{user?.phone || "Not added"}</strong>
                  </div>
                  <div>
                    <small>Role</small>
                    <strong>{user?.role || "Patient"}</strong>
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

export default UserDashboard;
