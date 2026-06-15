import '../styles/TimeSlotPicker.css';

export default function TimeSlotPicker({ availableSlots, onSlotSelect }) {
  const timeSlots = availableSlots || [
    '09:00 AM', '09:30 AM', '10:00 AM', '10:30 AM',
    '11:00 AM', '11:30 AM', '01:00 PM', '01:30 PM',
    '02:00 PM', '02:30 PM', '03:00 PM', '03:30 PM',
    '04:00 PM', '04:30 PM'
  ];

  return (
    <div className="time-slot-picker">
      <h3>Select Time Slot</h3>
      <div className="slots-grid">
        {timeSlots.map(slot => (
          <button
            key={slot}
            className="slot-button"
            onClick={() => onSlotSelect(slot)}
          >
            {slot}
          </button>
        ))}
      </div>
    </div>
  );
}
