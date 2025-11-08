// src/App.jsx
// import { BrowserRouter, Routes, Route } from "react-router-dom";
import ChoosePortal from "./pages/ChoosePortal.jsx";
import LoginPage from "./pages/LoginPage.jsx";
import StudentAppointmentWizard from "./pages/StudentAppointmentWizard.jsx";
import ScheduleCalendar from "./pages/ScheduleCalendar.jsx"; // <-- THIS is the weekly calendar
import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { DashboardStudent } from './features/Dashboard/DashboardStudent';
import  DashboardNurse from './features/Dashboard/DashboardNurse';


import "./styles/hawkcare-auth.css";

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<ChoosePortal />} />
        <Route path="/login/:role" element={<LoginPage />} />
        <Route path="/student/appointment/wizard" element={<StudentAppointmentWizard />} />
        <Route path="/student/appointment/schedule" element={<ScheduleCalendar />} /> {/* <- only this */}
        <Route path="/dashboardstudent" element={<DashboardStudent/>} />
      </Routes>
    </Router>
  );
}
