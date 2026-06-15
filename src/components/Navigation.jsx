import '../styles/Navigation.css';

export default function Navigation({ activeTab, onTabChange }) {
  const tabs = [
    { id: 'dashboard', label: 'Dashboard' },
    { id: 'book', label: 'Book Appointment' },
    { id: 'manage', label: 'Manage Appointments' },
    { id: 'records', label: 'Patient Records' },
    { id: 'admin', label: 'Admin Panel' },
  ];

  return (
    <nav className="navigation">
      <ul className="nav-list">
        {tabs.map(tab => (
          <li key={tab.id}>
            <button
              className={`nav-button ${activeTab === tab.id ? 'active' : ''}`}
              onClick={() => onTabChange(tab.id)}
            >
              {tab.label}
            </button>
          </li>
        ))}
      </ul>
    </nav>
  );
}
