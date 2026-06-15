// Notification Service - Handles reminders and notifications

export const notificationService = {
  // Send email reminder
  sendEmailReminder: async (patientEmail, appointmentData) => {
    console.log('Sending email reminder to:', patientEmail, appointmentData);
    return Promise.resolve({ status: 'sent' });
  },

  // Send SMS reminder
  sendSmsReminder: async (patientPhone, appointmentData) => {
    console.log('Sending SMS reminder to:', patientPhone, appointmentData);
    return Promise.resolve({ status: 'sent' });
  },

  // Schedule automated reminder (24 hours before)
  scheduleReminder: async (appointmentId, appointmentDate) => {
    console.log('Scheduling reminder for appointment:', appointmentId);
    return Promise.resolve({ id: appointmentId, reminderScheduled: true });
  },

  // Cancel reminder
  cancelReminder: async (appointmentId) => {
    console.log('Cancelling reminder for appointment:', appointmentId);
    return Promise.resolve({ id: appointmentId, reminderCancelled: true });
  }
};
