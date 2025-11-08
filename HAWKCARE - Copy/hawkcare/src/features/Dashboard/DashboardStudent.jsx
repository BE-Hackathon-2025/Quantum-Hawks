import React from "react";

export function DashboardStudent() {
  const [loading, setLoading] = React.useState(true);
  // const [profile, setProfile] = React.useState({
  //   name: "John Doe",
  //   firstName: "John",
  // });
  const [profile, setProfile] = React.useState({
    name: "",
    firstName: "",
  });
  const [nextAppt, setNextAppt] = React.useState({
    date: "2025-11-12",
    time: "10:30 AM",
    provider: "Nurse Joy, RN",
    location: "Health Center, Room 204",
    reason: "Follow-up Checkup",
  });

  React.useEffect(() => {
    async function fetchData() {
      const response = await fetch(
        "http://172.20.153.127:5000/student/dashboard"
      );
      const data = await response.json();
      setProfile({ name: data.email, firstName: data.user_id });
    }
    fetchData();
  }, [profile]);

  const handleNewAppointment = () => {
    window.location.href = "/appointments/new";
  };

  const containerStyle = {
    minHeight: "100vh",
    backgroundColor: "#f9fafb",
    padding: "24px",
  };

  const maxWidthStyle = {
    maxWidth: "1200px",
    margin: "0 auto",
  };

  const headerStyle = {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "24px",
    flexWrap: "wrap",
    gap: "16px",
  };

  const titleStyle = {
    fontSize: "24px",
    fontWeight: "600",
    color: "#111827",
    marginBottom: "4px",
  };

  const subtitleStyle = {
    fontSize: "14px",
    color: "#6b7280",
  };

  const newAppointmentButtonStyle = {
    padding: "12px 24px",
    backgroundColor: "#667eea",
    color: "white",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    fontSize: "16px",
    fontWeight: "600",
    transition: "background-color 0.3s",
    boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
  };

  const appointmentCardStyle = {
    backgroundColor: "white",
    padding: "24px",
    borderRadius: "12px",
    boxShadow: "0 1px 3px rgba(0,0,0,0.1)",
    border: "1px solid #e5e7eb",
    marginBottom: "24px",
  };

  const appointmentTitleStyle = {
    fontSize: "18px",
    fontWeight: "600",
    color: "#111827",
    marginBottom: "16px",
  };

  const appointmentDetailStyle = {
    display: "flex",
    alignItems: "center",
    marginBottom: "12px",
    fontSize: "14px",
    color: "#374151",
  };

  const iconStyle = {
    marginRight: "12px",
    fontSize: "18px",
  };

  const clinicStatusStyle = {
    backgroundColor: "#f0fdf4",
    padding: "24px",
    borderRadius: "12px",
    border: "2px solid #86efac",
  };

  const statusTitleStyle = {
    fontSize: "16px",
    fontWeight: "600",
    color: "#166534",
    marginBottom: "8px",
  };

  const statusTextStyle = {
    fontSize: "14px",
    color: "#15803d",
    margin: "4px 0",
  };

  return (
    <div style={containerStyle}>
      <div style={maxWidthStyle}>
        {/* Header with New Appointment Button */}
        <header style={headerStyle}>
          <div>
            <h1 style={titleStyle}>
              {loading ? "Loading..." : "Welcome back, " + profile.name + "!"}
            </h1>
            <p style={subtitleStyle}>Your health at a glance</p>
          </div>
          <button
            style={newAppointmentButtonStyle}
            onClick={handleNewAppointment}
            onMouseOver={(e) => (e.target.style.backgroundColor = "#5568d3")}
            onMouseOut={(e) => (e.target.style.backgroundColor = "#667eea")}
          >
            📅 Make a New Appointment
          </button>
        </header>

        {/* Next Appointment Card */}
        {!loading && nextAppt && (
          <div style={appointmentCardStyle}>
            <h2 style={appointmentTitleStyle}>Next Appointment</h2>

            <div style={appointmentDetailStyle}>
              <span style={iconStyle}>📅</span>
              <strong>Date:</strong>&nbsp;{nextAppt.date}
            </div>

            <div style={appointmentDetailStyle}>
              <span style={iconStyle}>🕐</span>
              <strong>Time:</strong>&nbsp;{nextAppt.time}
            </div>

            <div style={appointmentDetailStyle}>
              <span style={iconStyle}>👨‍⚕️</span>
              <strong>Provider:</strong>&nbsp;{nextAppt.provider}
            </div>

            <div style={appointmentDetailStyle}>
              <span style={iconStyle}>📍</span>
              <strong>Location:</strong>&nbsp;{nextAppt.location}
            </div>

            <div style={appointmentDetailStyle}>
              <span style={iconStyle}>📝</span>
              <strong>Reason:</strong>&nbsp;{nextAppt.reason}
            </div>
          </div>
        )}

        {/* Clinic Status */}
        <div style={clinicStatusStyle}>
          <h3 style={statusTitleStyle}>🏥 Clinic Status</h3>
          <p style={statusTextStyle}>✅ Open today: 8:00 AM - 5:00 PM</p>
          <p style={statusTextStyle}>📞 For emergencies: Call (555) 123-4567</p>
        </div>
      </div>
    </div>
  );
}
