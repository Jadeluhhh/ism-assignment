import { useState } from 'react';
import '../styles/pages/BookAppointment.css';
import Calendar from '../components/Calendar';
import TimeSlotPicker from '../components/TimeSlotPicker';

export default function BookAppointment({ onAppointmentBook }) {
  const [formData, setFormData] = useState({
    patientName: '',
    email: '',
    phone: '',
    service: '',
    date: '',
    time: '',
    notes: ''
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleDateSelect = (date) => {
    setFormData(prev => ({
      ...prev,
      date: date.toISOString().split('T')[0]
    }));
  };

  const handleTimeSelect = (time) => {
    setFormData(prev => ({
      ...prev,
      time
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onAppointmentBook?.(formData);
    setFormData({
      patientName: '',
      email: '',
      phone: '',
      service: '',
      date: '',
      time: '',
      notes: ''
    });
  };

  return (
    <div className="book-appointment">
      <h2>Book an Appointment</h2>
      
      <div className="book-form-container">
        <form onSubmit={handleSubmit} className="appointment-form">
          <div className="form-group">
            <label>Patient Name *</label>
            <input
              type="text"
              name="patientName"
              value={formData.patientName}
              onChange={handleInputChange}
              required
            />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Email *</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                required
              />
            </div>
            <div className="form-group">
              <label>Phone *</label>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleInputChange}
                required
              />
            </div>
          </div>

          <div className="form-group">
            <label>Service *</label>
            <select name="service" value={formData.service} onChange={handleInputChange} required>
              <option value="">Select a service</option>
              <option value="consultation">General Consultation</option>
              <option value="checkup">Health Checkup</option>
              <option value="dental">Dental</option>
              <option value="pediatric">Pediatric</option>
              <option value="followup">Follow-up Visit</option>
            </select>
          </div>

          <div className="form-group">
            <label>Notes</label>
            <textarea
              name="notes"
              value={formData.notes}
              onChange={handleInputChange}
              rows="4"
              placeholder="Any additional notes or requirements..."
            />
          </div>

          <div className="form-group">
            <label>Selected Date: {formData.date || 'Not selected'}</label>
            <label>Selected Time: {formData.time || 'Not selected'}</label>
          </div>

          <button type="submit" className="btn-submit" disabled={!formData.patientName || !formData.date || !formData.time}>
            Book Appointment
          </button>
        </form>

        <div className="calendar-section">
          <Calendar onDateSelect={handleDateSelect} />
          {formData.date && <TimeSlotPicker onSlotSelect={handleTimeSelect} />}
        </div>
      </div>
    </div>
  );
}
