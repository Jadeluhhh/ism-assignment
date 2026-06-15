import '../styles/pages/AdminPanel.css';

export default function AdminPanel({ appointments }) {
  const totalAppointments = appointments.length;
  const scheduledToday = appointments.filter(apt => apt.date === new Date().toISOString().split('T')[0]).length;

  return (
    <div className="admin-panel">
      <h2>Admin Panel</h2>

      <div className="admin-stats">
        <div className="stat-box">
          <h4>Total Appointments</h4>
          <p className="stat-value">{totalAppointments}</p>
        </div>
        <div className="stat-box">
          <h4>Scheduled Today</h4>
          <p className="stat-value">{scheduledToday}</p>
        </div>
      </div>

      <div className="admin-section">
        <h3>Clinical Hours</h3>
        <div className="settings-form">
          <div className="setting-group">
            <label>Clinic Hours Start</label>
            <input type="time" defaultValue="09:00" />
          </div>
          <div className="setting-group">
            <label>Clinic Hours End</label>
            <input type="time" defaultValue="17:00" />
          </div>
        </div>
      </div>

      <div className="admin-section">
        <h3>Notification Settings</h3>
        <div className="settings-form">
          <label className="checkbox">
            <input type="checkbox" defaultChecked /> Enable Email Reminders
          </label>
          <label className="checkbox">
            <input type="checkbox" defaultChecked /> Enable SMS Reminders
          </label>
          <label className="checkbox">
            <input type="checkbox" /> Enable Push Notifications
          </label>
          <button className="btn-save">Update Notifications</button>
        </div>
      </div>
    </div>
  );
}
