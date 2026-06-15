import { useState } from 'react';
import '../styles/pages/PatientRecords.css';
import Modal from '../components/Modal';

const parseTimeTo24 = (time) => {
  const [value, period] = time.split(' ');
  const [hours, minutes] = value.split(':').map(Number);
  let hour24 = hours;

  if (period === 'PM' && hours < 12) hour24 += 12;
  if (period === 'AM' && hours === 12) hour24 = 0;

  return `${hour24.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}`;
};

export default function PatientRecords({ appointments }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedAppointment, setSelectedAppointment] = useState(null);

  const latestAppointmentsByPatient = Object.values(
    appointments.reduce((acc, apt) => {
      const existing = acc[apt.patientName];
      const currentDate = new Date(`${apt.date}T${parseTimeTo24(apt.time)}`);

      if (!existing) {
        acc[apt.patientName] = apt;
      } else {
        const existingDate = new Date(`${existing.date}T${parseTimeTo24(existing.time)}`);
        if (currentDate > existingDate) {
          acc[apt.patientName] = apt;
        }
      }

      return acc;
    }, {})
  );

  const filteredPatients = latestAppointmentsByPatient.filter((patient) =>
    patient.patientName.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="patient-records">
      <h2>Patient Records</h2>

      <div className="search-section">
        <input
          type="text"
          placeholder="Search patient by name..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="search-input"
        />
      </div>

      <div className="records-table">
        <table>
          <thead>
            <tr>
              <th>Patient Name</th>
              <th>Email</th>
              <th>Phone</th>
              <th>Last Service</th>
              <th>Appointments</th>
            </tr>
          </thead>
          <tbody>
            {filteredPatients.length > 0 ? (
              filteredPatients.map((patient) => {
                const patientAppointments = appointments.filter(
                  (apt) => apt.patientName === patient.patientName
                );
                const latestAppointment = patient;

                return (
                  <tr key={patient.patientName}>
                    <td>{patient.patientName}</td>
                    <td>{patient.email}</td>
                    <td>{patient.phone}</td>
                    <td>
                      <button
                        type="button"
                        className="service-link"
                        onClick={() => setSelectedAppointment(latestAppointment)}
                      >
                        {latestAppointment.service}
                      </button>
                    </td>
                    <td>{patientAppointments.length}</td>
                  </tr>
                );
              })
            ) : (
              <tr>
                <td colSpan="5" className="empty-message">No patients found</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <Modal
        isOpen={!!selectedAppointment}
        title={selectedAppointment ? selectedAppointment.service : ''}
        onClose={() => setSelectedAppointment(null)}
      >
        {selectedAppointment && (
          <div className="appointment-detail-modal">
            <p>
              <strong>Doctor:</strong> {selectedAppointment.doctorName}
            </p>
            <p>
              <strong>Date:</strong> {selectedAppointment.date}
            </p>
            <p>
              <strong>Time:</strong> {selectedAppointment.time}
            </p>
            <p>
              <strong>Service overview:</strong>
            </p>
            <p>{selectedAppointment.serviceDescription || 'No description available.'}</p>
            <p>
              <strong>Appointment overview:</strong>
            </p>
            <p>{selectedAppointment.overview || 'No overview available.'}</p>
            <p>
              <strong>Discussed:</strong>
            </p>
            <p>{selectedAppointment.notes || 'No notes available.'}</p>
          </div>
        )}
      </Modal>
    </div>
  );
}
