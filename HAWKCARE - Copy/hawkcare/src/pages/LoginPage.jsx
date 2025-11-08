// src/pages/LoginPage.jsx

import { useState } from "react";
import LoginForm from "../shared/LoginForm";

// ================================
// LoginPage Component
// ================================
// This component serves as the login logic layer for both Student and Nurse portals.
// It determines which login endpoint to call based on the user role
// and passes the correct props to the reusable LoginForm component.
export default function LoginPage({ role }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const flaskServer = "172.20.153.127:5000/";

  // Define API endpoints for different user roles.
  const endpoints = {
    student: "/login",
    nurse: "/nurse/login",
  };

  // Determine which title to show on the page.
  const title = role === "nurse" ? "Nurse Login" : "Student Login";

  // Determine which API endpoint to call based on the role.
  const endpoint = endpoints[role] ?? "/api/login";

  // ============================
  // handleLogin FUNCTION
  // ============================
  const handleLogin = async (e) => {
    console.log('yuh');
    e.preventDefault();
    try {
      const res = await fetch(`${flaskServer}${endpoint}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        throw new Error(err?.message || "Login failed");
      }

      const data = await res.json().catch(() => ({}));
      alert(`${title} success! (mock)\nToken: ${data?.token ?? "N/A"}`);
    } catch (e) {
      alert(e.message);
    }
  };

  // ============================
  // COMPONENT OUTPUT
  // ============================
  return (
    <LoginForm
      title={title}
      email={email}
      setEmail={setEmail}
      password={password}
      setPassword={setPassword}
    />
  );
}
