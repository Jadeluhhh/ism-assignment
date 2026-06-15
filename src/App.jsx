import { useState } from 'react';
import './App.css';
import Header from './components/Header';
import Navigation from './components/Navigation';
import Dashboard from './pages/Dashboard';
import BookAppointment from './pages/BookAppointment';
import ManageAppointments from './pages/ManageAppointments';
import PatientRecords from './pages/PatientRecords';
import AdminPanel from './pages/AdminPanel';
import { mockAppointments } from './data/mockData';
import { useAppointments } from './hooks/useAppointments';

function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const { appointments, addAppointment, updateAppointment, cancelAppointment } = useAppointments(mockAppointments);

  const handleAppointmentBook = (formData) => {
    addAppointment(formData);
    setActiveTab('manage');
    alert('Appointment booked successfully! A confirmation email has been sent.');
  };

  const handleAppointmentUpdate = (updatedAppointment) => {
    updateAppointment(updatedAppointment.id, updatedAppointment);
    alert('Appointment updated successfully!');
  };

  const handleAppointmentCancel = (id) => {
    cancelAppointment(id);
    alert('Appointment cancelled successfully!');
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard appointments={appointments} />;
      case 'book':
        return <BookAppointment onAppointmentBook={handleAppointmentBook} />;
      case 'manage':
        return (
          <ManageAppointments
            appointments={appointments}
            onAppointmentUpdate={handleAppointmentUpdate}
            onAppointmentCancel={handleAppointmentCancel}
          />
        );
      case 'records':
        return <PatientRecords appointments={appointments} />;
      case 'admin':
        return <AdminPanel appointments={appointments} />;
      default:
        return <Dashboard appointments={appointments} />;
    }
  };

  return (
    <div className="app">
      <Header />
      <Navigation activeTab={activeTab} onTabChange={setActiveTab} />
      <main className="main-content">
        {renderContent()}
      </main>
    </div>
  );
}

export default App;
