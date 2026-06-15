import '../styles/AppointmentCard.css';

export default function AppointmentCard({ appointment, onEdit, onCancel }) {
  return (
    <div className="appointment-card">
      <div className="card-header">
        <h4>{appointment.patientName}</h4>
        <span className={`status ${appointment.status}`}>{appointment.status}</span>
      </div>
      <div className="card-body">
        <p><strong>Date:</strong> {appointment.date}</p>
        <p><strong>Time:</strong> {appointment.time}</p>
        <p><strong>Service:</strong> {appointment.service}</p>
        <p><strong>Notes:</strong> {appointment.notes || 'N/A'}</p>
      </div>
      <div className="card-actions">
        <button className="btn-edit" onClick={() => onEdit(appointment)}>Edit</button>
        <button className="btn-cancel" onClick={() => onCancel(appointment.id)}>Cancel</button>
      </div>
    </div>
  );
}
