import { useState } from 'react';
import '../styles/pages/ManageAppointments.css';
import AppointmentCard from '../components/AppointmentCard';
import Modal from '../components/Modal';

export default function ManageAppointments({ appointments, onAppointmentUpdate, onAppointmentCancel }) {
  const [filterStatus, setFilterStatus] = useState('all');
  const [editingAppointment, setEditingAppointment] = useState(null);
  const [showModal, setShowModal] = useState(false);

  const filteredAppointments = filterStatus === 'all'
    ? appointments
    : appointments.filter(apt => apt.status === filterStatus);

  const handleEditClick = (appointment) => {
    setEditingAppointment(appointment);
    setShowModal(true);
  };

  const handleSaveEdit = () => {
    onAppointmentUpdate?.(editingAppointment);
    setShowModal(false);
    setEditingAppointment(null);
  };

  const handleCancelAppointment = (id) => {
    if (window.confirm('Are you sure you want to cancel this appointment?')) {
      onAppointmentCancel?.(id);
    }
  };

  return (
    <div className="manage-appointments">
      <h2>Manage Appointments</h2>

      <div className="filter-section">
        <label>Filter by Status:</label>
        <select value={filterStatus} onChange={(e) => setFilterStatus(e.target.value)}>
          <option value="all">All</option>
          <option value="scheduled">Scheduled</option>
          <option value="completed">Completed</option>
          <option value="cancelled">Cancelled</option>
        </select>
      </div>

      <div className="appointments-list">
        {filteredAppointments.length > 0 ? (
          filteredAppointments.map(apt => (
            <AppointmentCard
              key={apt.id}
              appointment={apt}
              onEdit={handleEditClick}
              onCancel={handleCancelAppointment}
            />
          ))
        ) : (
          <p>No appointments found with the selected filter.</p>
        )}
      </div>

      <Modal
        isOpen={showModal}
        title="Edit Appointment"
        onClose={() => setShowModal(false)}
        onConfirm={handleSaveEdit}
        confirmText="Save Changes"
      >
        {editingAppointment && (
          <div className="edit-form">
            <div className="form-group">
              <label>Date</label>
              <input
                type="date"
                value={editingAppointment.date}
                onChange={(e) => setEditingAppointment({ ...editingAppointment, date: e.target.value })}
              />
            </div>
            <div className="form-group">
              <label>Time</label>
              <input
                type="time"
                value={editingAppointment.time}
                onChange={(e) => setEditingAppointment({ ...editingAppointment, time: e.target.value })}
              />
            </div>
            <div className="form-group">
              <label>Notes</label>
              <textarea
                value={editingAppointment.notes}
                onChange={(e) => setEditingAppointment({ ...editingAppointment, notes: e.target.value })}
              />
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
