import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const DashboardNurse = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    totalPatients: 45,
    todayAppointments: 12,
    
    criticalAlerts: 2
  });
  const [profile, setProfile] = useState({
    name: 'Nurse Joy',
    department: 'General Care'
  });
  const [recentActivities, setRecentActivities] = useState([
    {
      type: 'vitals',
      description: 'Recorded vitals for Patient #1234',
      timestamp: '10 minutes ago'
    },
    {
      type: 'appointment',
      description: 'Completed appointment with Patient #5678',
      timestamp: '25 minutes ago'
    },
    {
      type: 'note',
      description: 'Added notes to Patient #9012',
      timestamp: '1 hour ago'
    }
  ]);
  const [upcomingAppointments, setUpcomingAppointments] = useState([
    {
      id: 1,
      patient_name: 'John Smith',
      appointment_type: 'Check-up',
      time: '10:00 AM',
      status: 'Scheduled'
    },
    {
      id: 2,
      patient_name: 'Sarah Johnson',
      appointment_type: 'Follow-up',
      time: '11:30 AM',
      status: 'Scheduled'
    },
    {
      id: 3,
      patient_name: 'Michael Brown',
      appointment_type: 'Vitals Check',
      time: '2:00 PM',
      status: 'Scheduled'
    }
  ]);

  useEffect(() => {
    // Simulate loading
    setTimeout(() => {
      setLoading(false);
    }, 500);
  }, []);

  // Styles
  const containerStyle = {
    minHeight: '100vh',
    backgroundColor: '#f9fafb'
  };

  const headerStyle = {
    backgroundColor: 'white',
    boxShadow: '0 1px 3px rgba(0,0,0,0.1)'
  };

  const headerContentStyle = {
    maxWidth: '1280px',
    margin: '0 auto',
    padding: '16px 24px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between'
  };

  const titleStyle = {
    fontSize: '24px',
    fontWeight: 'bold',
    color: '#111827',
    marginBottom: '4px'
  };

  const subtitleStyle = {
    color: '#6b7280',
    marginTop: '4px'
  };

  const bellButtonStyle = {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    padding: '8px 16px',
    backgroundColor: '#2563eb',
    color: 'white',
    border: 'none',
    borderRadius: '8px',
    cursor: 'pointer',
    fontSize: '14px',
    fontWeight: '600'
  };

  const mainContentStyle = {
    maxWidth: '1280px',
    margin: '0 auto',
    padding: '32px 24px'
  };

  const statsGridStyle = {
    display: 'grid',
    gridTemplateColumns: 'repeat(3, 1fr)',
    gap: '24px',
    marginBottom: '32px'
  };

  const statCardStyle = {
    backgroundColor: 'white',
    borderRadius: '8px',
    boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
    padding: '24px',
    cursor: 'pointer',
    transition: 'box-shadow 0.3s'
  };

  const statCardHoverStyle = {
    boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
  };

  const statContentStyle = {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between'
  };

  const statTitleStyle = {
    color: '#6b7280',
    fontSize: '14px',
    fontWeight: '500'
  };

  const statValueStyle = {
    fontSize: '30px',
    fontWeight: 'bold',
    marginTop: '8px'
  };

  const iconContainerStyle = (bgColor) => ({
    padding: '12px',
    borderRadius: '50%',
    backgroundColor: bgColor
  });

  const twoColumnGridStyle = {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: '24px'
  };

  const cardStyle = {
    backgroundColor: 'white',
    borderRadius: '8px',
    boxShadow: '0 1px 3px rgba(0,0,0,0.1)'
  };

  const cardHeaderStyle = {
    padding: '24px',
    borderBottom: '1px solid #e5e7eb'
  };

  const cardTitleStyle = {
    fontSize: '18px',
    fontWeight: '600',
    color: '#111827'
  };

  const cardBodyStyle = {
    padding: '24px'
  };

  const appointmentItemStyle = {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: '16px',
    backgroundColor: '#f9fafb',
    borderRadius: '8px',
    marginBottom: '16px'
  };

  const appointmentLeftStyle = {
    display: 'flex',
    alignItems: 'center',
    gap: '12px'
  };

  const avatarStyle = {
    width: '40px',
    height: '40px',
    backgroundColor: '#dbeafe',
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '20px'
  };

  const appointmentNameStyle = {
    fontWeight: '500',
    color: '#111827'
  };

  const appointmentTypeStyle = {
    fontSize: '14px',
    color: '#6b7280'
  };

  const appointmentTimeStyle = {
    fontSize: '14px',
    fontWeight: '500',
    color: '#111827'
  };

  const appointmentStatusStyle = {
    fontSize: '12px',
    color: '#6b7280'
  };

  const viewAllButtonStyle = {
    width: '100%',
    marginTop: '16px',
    padding: '8px 16px',
    color: '#2563eb',
    backgroundColor: 'transparent',
    border: 'none',
    borderRadius: '8px',
    cursor: 'pointer',
    fontSize: '14px',
    fontWeight: '500',
    transition: 'background-color 0.3s'
  };

  const activityItemStyle = {
    display: 'flex',
    alignItems: 'start',
    gap: '12px',
    marginBottom: '16px'
  };

  const activityIconStyle = (bgColor) => ({
    width: '32px',
    height: '32px',
    borderRadius: '50%',
    backgroundColor: bgColor,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0
  });

  const activityDescStyle = {
    fontSize: '14px',
    color: '#111827'
  };

  const activityTimeStyle = {
    fontSize: '12px',
    color: '#6b7280',
    marginTop: '4px'
  };

  const quickActionsStyle = {
    marginTop: '32px',
    backgroundColor: 'white',
    borderRadius: '8px',
    boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
    padding: '24px'
  };

  const quickActionsGridStyle = {
    display: 'grid',
    gridTemplateColumns: 'repeat(4, 1fr)',
    gap: '16px'
  };

  const actionButtonStyle = (bgColor, hoverColor) => ({
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    padding: '16px',
    backgroundColor: bgColor,
    border: 'none',
    borderRadius: '8px',
    cursor: 'pointer',
    fontSize: '14px',
    fontWeight: '500',
    transition: 'background-color 0.3s',
    color: '#111827'
  });

  if (loading) {
    return (
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100vh' }}>
        <div style={{
          width: '48px',
          height: '48px',
          border: '4px solid #e5e7eb',
          borderTopColor: '#2563eb',
          borderRadius: '50%',
          animation: 'spin 1s linear infinite'
        }}></div>
        <style>{`
          @keyframes spin {
            to { transform: rotate(360deg); }
          }
        `}</style>
      </div>
    );
  }

  return (
    <div style={containerStyle}>
      {/* Header */}
      <div style={headerStyle}>
        <div style={headerContentStyle}>
          <div>
            <h1 style={titleStyle}>Nurse Dashboard</h1>
            <p style={subtitleStyle}>Welcome back, {profile.name}! Here's your overview for today.</p>
          </div>
          <button style={bellButtonStyle}>
            🔔 Notifications
          </button>
        </div>
      </div>

      <div style={mainContentStyle}>
        {/* Stats Grid */}
        <div style={statsGridStyle}>
          {/* Total Patients */}
          <div 
            style={statCardStyle}
            onMouseEnter={(e) => e.currentTarget.style.boxShadow = statCardHoverStyle.boxShadow}
            onMouseLeave={(e) => e.currentTarget.style.boxShadow = statCardStyle.boxShadow}
          >
            <div style={statContentStyle}>
              <div>
                <p style={statTitleStyle}>Total Patients</p>
                <p style={statValueStyle}>{stats.totalPatients}</p>
              </div>
              <div style={iconContainerStyle('#2563eb')}>
                <span style={{ color: 'white', fontSize: '24px' }}>👥</span>
              </div>
            </div>
          </div>

          {/* Today's Appointments */}
          <div 
            style={statCardStyle}
            onMouseEnter={(e) => e.currentTarget.style.boxShadow = statCardHoverStyle.boxShadow}
            onMouseLeave={(e) => e.currentTarget.style.boxShadow = statCardStyle.boxShadow}
          >
            <div style={statContentStyle}>
              <div>
                <p style={statTitleStyle}>Today's Appointments</p>
                <p style={statValueStyle}>{stats.todayAppointments}</p>
              </div>
              <div style={iconContainerStyle('#16a34a')}>
                <span style={{ color: 'white', fontSize: '24px' }}>📅</span>
              </div>
            </div>
          </div>

       
         

          {/* Critical Alerts */}
          <div 
            style={statCardStyle}
            onMouseEnter={(e) => e.currentTarget.style.boxShadow = statCardHoverStyle.boxShadow}
            onMouseLeave={(e) => e.currentTarget.style.boxShadow = statCardStyle.boxShadow}
          >
            <div style={statContentStyle}>
              <div>
                <p style={statTitleStyle}>Critical Alerts</p>
                <p style={statValueStyle}>{stats.criticalAlerts}</p>
              </div>
              <div style={iconContainerStyle('#dc2626')}>
                <span style={{ color: 'white', fontSize: '24px' }}>⚠️</span>
              </div>
            </div>
          </div>
        </div>

        <div style={twoColumnGridStyle}>
          {/* Upcoming Appointments */}
          <div style={cardStyle}>
            <div style={cardHeaderStyle}>
              <h2 style={cardTitleStyle}>Upcoming Appointments</h2>
            </div>
            <div style={cardBodyStyle}>
              {upcomingAppointments.length === 0 ? (
                <p style={{ color: '#6b7280', textAlign: 'center', padding: '16px' }}>No upcoming appointments</p>
              ) : (
                <>
                  {upcomingAppointments.map((appointment) => (
                    <div key={appointment.id} style={appointmentItemStyle}>
                      <div style={appointmentLeftStyle}>
                        <div style={avatarStyle}>
                          👤
                        </div>
                        <div>
                          <p style={appointmentNameStyle}>{appointment.patient_name}</p>
                          <p style={appointmentTypeStyle}>{appointment.appointment_type}</p>
                        </div>
                      </div>
                      <div style={{ textAlign: 'right' }}>
                        <p style={appointmentTimeStyle}>{appointment.time}</p>
                        <p style={appointmentStatusStyle}>{appointment.status}</p>
                      </div>
                    </div>
                  ))}
                  <button 
                    style={viewAllButtonStyle}
                    onMouseEnter={(e) => e.target.style.backgroundColor = '#dbeafe'}
                    onMouseLeave={(e) => e.target.style.backgroundColor = 'transparent'}
                  >
                    View All Appointments
                  </button>
                </>
              )}
            </div>
          </div>

          {/* Recent Activities */}
          <div style={cardStyle}>
            <div style={cardHeaderStyle}>
              <h2 style={cardTitleStyle}>Recent Activities</h2>
            </div>
            <div style={cardBodyStyle}>
              {recentActivities.length === 0 ? (
                <p style={{ color: '#6b7280', textAlign: 'center', padding: '16px' }}>No recent activities</p>
              ) : (
                <div>
                  {recentActivities.map((activity, index) => (
                    <div key={index} style={activityItemStyle}>
                      <div style={activityIconStyle(
                        activity.type === 'vitals' ? '#dcfce7' :
                        activity.type === 'appointment' ? '#dbeafe' :
                        '#fef9c3'
                      )}>
                        <span style={{ fontSize: '16px' }}>
                          {activity.type === 'vitals' ? '📊' :
                           activity.type === 'appointment' ? '📅' :
                           '📝'}
                        </span>
                      </div>
                      <div style={{ flex: 1 }}>
                        <p style={activityDescStyle}>{activity.description}</p>
                        <p style={activityTimeStyle}>{activity.timestamp}</p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div style={quickActionsStyle}>
          <h2 style={cardTitleStyle}>Quick Actions</h2>
          <div style={quickActionsGridStyle}>
            <button 
              style={actionButtonStyle('#dbeafe', '#bfdbfe')}
              onMouseEnter={(e) => e.target.style.backgroundColor = '#bfdbfe'}
              onMouseLeave={(e) => e.target.style.backgroundColor = '#dbeafe'}
            >
              📊 Record Vitals
            </button>
            <button 
              style={actionButtonStyle('#dcfce7', '#bbf7d0')}
              onMouseEnter={(e) => e.target.style.backgroundColor = '#bbf7d0'}
              onMouseLeave={(e) => e.target.style.backgroundColor = '#dcfce7'}
            >
              👥 View Patients
            </button>
            <button 
              style={actionButtonStyle('#f3e8ff', '#e9d5ff')}
              onMouseEnter={(e) => e.target.style.backgroundColor = '#e9d5ff'}
              onMouseLeave={(e) => e.target.style.backgroundColor = '#f3e8ff'}
            >
              📅 Appointments
            </button>
            <button 
              style={actionButtonStyle('#fef9c3', '#fef08a')}
              onMouseEnter={(e) => e.target.style.backgroundColor = '#fef08a'}
              onMouseLeave={(e) => e.target.style.backgroundColor = '#fef9c3'}
            >
              📄 Reports
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardNurse;