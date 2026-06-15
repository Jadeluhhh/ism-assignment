import '../styles/pages/Dashboard.css';
import AppointmentCard from '../components/AppointmentCard';

export default function Dashboard({ appointments }) {
  const upcomingAppointments = appointments.filter(apt => apt.status === 'scheduled');
  const completedAppointments = appointments.filter(apt => apt.status === 'completed');
  const cancelledAppointments = appointments.filter(apt => apt.status === 'cancelled');

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <h2>Dashboard Overview</h2>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <h3>{upcomingAppointments.length}</h3>
          <p>Upcoming Appointments</p>
        </div>
        <div className="stat-card">
          <h3>{completedAppointments.length}</h3>
          <p>Completed</p>
        </div>
        <div className="stat-card">
          <h3>{cancelledAppointments.length}</h3>
          <p>Cancelled</p>
        </div>
        <div className="stat-card">
          <h3>{appointments.length}</h3>
          <p>Total Appointments</p>
        </div>
      </div>

      <div className="appointments-section">
        <h3>Upcoming Appointments</h3>
        <div className="appointments-list">
          {upcomingAppointments.length > 0 ? (
            upcomingAppointments.map(apt => (
              <AppointmentCard key={apt.id} appointment={apt} />
            ))
          ) : (
            <p>No upcoming appointments</p>
          )}
        </div>
      </div>
    </div>
  );
}
