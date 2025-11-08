// src/pages/ScheduleCalendar.jsx

// Import FullCalendar and its necessary plugins.
// FullCalendar is a JavaScript calendar library that allows us to display
// and interact with scheduling data in a customizable view.
import FullCalendar from "@fullcalendar/react";
import timeGridPlugin from "@fullcalendar/timegrid";     // Enables the "weekly time grid" view
import interactionPlugin from "@fullcalendar/interaction"; // Enables click and drag interactions

// Import the shared HawkCare styling file for consistent UI design
import "../styles/hawkcare-auth.css";

// ================================
// ScheduleCalendar Component
// ================================
// This page displays the calendar interface for the HawkCare app.
// Currently, it shows an empty weekly view (no appointments yet).
export default function ScheduleCalendar() {
  return (
    // Outer container for the calendar page
    <div className="calendar-page">
      
      {/* ===== HEADER SECTION =====
          Displays the page title and short description above the calendar. */}
      <header className="calendar-header">
        <div className="calendar-titles">
          {/* Main title */}
          <h1 className="auth-title">Schedule</h1>

          {/* Subtitle to provide context to the user */}
          <p className="auth-subtitle">Weekly view. No appointments loaded yet.</p>
        </div>
      </header>

      {/* ===== MAIN CALENDAR SECTION ===== */}
      <main className="calendar-main">
        {/* Container that wraps the FullCalendar instance */}
        <div className="calendar-container">

          {/* FullCalendar Component
              This renders the interactive calendar using the time grid view. */}
          <FullCalendar
            // Plugins that define calendar features (weekly layout + interactions)
            plugins={[timeGridPlugin, interactionPlugin]}

            // Sets the default view type to a weekly "time grid"
            initialView="timeGridWeek"

            // Defines the calendar header toolbar configuration
            // "prev,next,today" = navigation buttons
            // "title" = centered current week label
            headerToolbar={{
              left: "prev,next today",
              center: "title",
              right: "",
            }}

            // Formats the column headers at the top of the week view (e.g. "Mon 10")
            columnHeaderFormat={{ weekday: "short", day: "numeric" }}

            // Controls what time slots are visible on the vertical axis (8 AM → 6 PM)
            slotMinTime="08:00:00"
            slotMaxTime="18:00:00"

            // Sets each slot's duration (30 minutes per slot)
            slotDuration="00:30:00"

            // Expands rows to fill available vertical space
            expandRows={true}

            // Hides the "All Day" section at the top of the calendar
            allDaySlot={false}

            // Displays a red line indicator for the current time
            nowIndicator={true}

            // Sets the calendar height to fill the available space
            height="100%"

            // Controls which day starts the week
            // 0 = Sunday, 1 = Monday (you can change this to 1 if needed)
            firstDay={0}

            // Optionally hide certain days (e.g. weekends) — empty means show all days
            hiddenDays={[]}

            // Placeholder for calendar events — currently empty
            // Later this will load real appointment data from the backend.
            events={[]}

            // Disables manual user selection of time slots
            selectable={false}

            // Limits number of events per day cell before showing “+more”
            dayMaxEventRows={true}
          />
        </div>
      </main>
    </div>
  );
}
