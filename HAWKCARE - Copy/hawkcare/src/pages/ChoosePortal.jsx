// src/pages/ChoosePortal.jsx

// Import the Link component from react-router-dom
// This allows navigation between pages without reloading the site.
import { Link } from "react-router-dom";

// Import the HawkcareLogo component (optional branding logo)
// You can comment this out if you’re not displaying a logo on this page.
import HawkcareLogo from "../shared/HawkcareLogo";

// Import the shared stylesheet for consistent styling across pages
import "../styles/hawkcare-auth.css";

// ================================
// ChoosePortal Component
// ================================
// This is the landing page for the HawkCare app.
// It lets the user select whether to log in as a student or as a nurse.
export default function ChoosePortal() {
  return (
    // Outer wrapper that centers content vertically and horizontally
    // The `.auth-page` class defines the background and layout.
    <div className="auth-page">

      {/* The main container card — styled with padding, rounded corners, and shadows */}
      <div className="auth-card">

        {/* Title of the app */}
        <h1 className="auth-title">HAWKCARE</h1>

        {/* Subtitle providing brief instruction */}
        <p className="auth-subtitle">Choose a portal to continue.</p>

        {/* Stack container to space buttons evenly */}
        <div className="stack">

          {/* ===== Student Portal Button =====
              The Link navigates to /login/student when clicked.
              Inside the Link, a styled <button> provides the visual element. */}
          <Link to="/login/student" className="btn-link">
            <button className="btn btn-primary">Student Portal</button>
          </Link>

          {/* ===== Nurse Portal Button =====
              Similar to above, but links to /login/nurse.
              The `btn-ghost` style gives it a white/outlined appearance. */}
          <Link to="/login/nurse" className="btn-link">
            <button className="btn btn-ghost">Nurse Portal</button>
          </Link>

        </div>
      </div>
    </div>
  );
}
