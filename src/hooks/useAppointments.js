import { useState, useCallback } from 'react';

export const useAppointments = (initialAppointments = []) => {
  const [appointments, setAppointments] = useState(initialAppointments);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const addAppointment = useCallback((appointment) => {
    try {
      const newAppointment = {
        id: Date.now(),
        status: 'scheduled',
        ...appointment
      };
      setAppointments(prev => [...prev, newAppointment]);
      return newAppointment;
    } catch (err) {
      setError(err.message);
    }
  }, []);

  const updateAppointment = useCallback((id, updates) => {
    try {
      setAppointments(prev =>
        prev.map(apt => apt.id === id ? { ...apt, ...updates } : apt)
      );
    } catch (err) {
      setError(err.message);
    }
  }, []);

  const cancelAppointment = useCallback((id) => {
    try {
      setAppointments(prev =>
        prev.map(apt =>
          apt.id === id ? { ...apt, status: 'cancelled' } : apt
        )
      );
    } catch (err) {
      setError(err.message);
    }
  }, []);

  const getAppointmentById = useCallback((id) => {
    return appointments.find(apt => apt.id === id);
  }, [appointments]);

  return {
    appointments,
    loading,
    error,
    addAppointment,
    updateAppointment,
    cancelAppointment,
    getAppointmentById
  };
};
