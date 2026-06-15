// Validation Utility Functions

export const validateEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

export const validatePhone = (phone) => {
  const phoneRegex = /^[\d\-\+\(\)\s]{10,}$/;
  return phoneRegex.test(phone.replace(/\s/g, ''));
};

export const validateAppointmentForm = (formData) => {
  const errors = {};

  if (!formData.patientName || formData.patientName.trim() === '') {
    errors.patientName = 'Patient name is required';
  }

  if (!formData.email || !validateEmail(formData.email)) {
    errors.email = 'Valid email is required';
  }

  if (!formData.phone || !validatePhone(formData.phone)) {
    errors.phone = 'Valid phone number is required';
  }

  if (!formData.service) {
    errors.service = 'Service selection is required';
  }

  if (!formData.date) {
    errors.date = 'Appointment date is required';
  }

  if (!formData.time) {
    errors.time = 'Appointment time is required';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors
  };
};

export const validatePatientRecord = (patientData) => {
  const errors = {};

  if (!patientData.name || patientData.name.trim() === '') {
    errors.name = 'Patient name is required';
  }

  if (!patientData.email || !validateEmail(patientData.email)) {
    errors.email = 'Valid email is required';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors
  };
};
