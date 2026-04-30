import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import "./index.css";
import Login from './pages/Login';

// User pages
import UserDashboard from './pages/user/UserDashboard';
import Appointment from './pages/user/Appointment';
import Profile from './pages/user/Profile';
import Medicine from './pages/user/Medicine';
import MedicalRecords from './pages/user/FindYourDoc';
import OfflineSupport from './pages/user/OfflineSupport';
import AiSup from "./pages/user/AiSup";
import DoctorList from "./pages/user/DoctorList";

// Doctor pages
import Docdash from './pages/admin/Docdash';
import Docappoint from './pages/admin/Docappoint';
import Patient from "./pages/admin/Patient";
import Registration from "./pages/Registration";
import DocProfile from "./pages/admin/DocProfile";

function App() {
  return (
    <Router>
      <Routes>

        <Route path="/" element={<Login />} />
        <Route path="/reg" element={<Registration />} />

        {/* 🔥 IMPORTANT ROUTE */}
        <Route path="/finddoc/:specialization" element={<DoctorList />} />

        {/* User Dashboard */}
        <Route path="/udash" element={<UserDashboard />}>
          <Route index element={<Profile />} />
          <Route path="appo" element={<Appointment />} />
          <Route path="profile" element={<Profile />} />
          <Route path="med" element={<Medicine />} />
          <Route path="records" element={<MedicalRecords />} />
          <Route path="support" element={<OfflineSupport />} />
          <Route path="assist" element={<AiSup />} />
        </Route>

        {/* Doctor Profile */}
        <Route path="/doctor/profile" element={<DocProfile />} />

        {/* Doctor Dashboard */}
        <Route path="/docdash" element={<Docdash />}>
                  <Route index element={<Patient />} />

          <Route path="docappo" element={<Docappoint />} />
          <Route path="patient" element={<Patient />} />
        </Route>

      </Routes>
    </Router>
  );
}

export default App;