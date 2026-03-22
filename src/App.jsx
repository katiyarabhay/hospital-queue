import React, { useState, useEffect } from 'react';
import { ActivitySquare } from 'lucide-react';
import RegistrationForm from './components/RegistrationForm';
import QueueList from './components/QueueList';
import { sortQueue } from './logic/PriorityQueue';
import './App.css';

function App() {
  const [queue, setQueue] = useState([]);
  
  // Resort queue periodically to account for wait time priority bumps
  useEffect(() => {
    const timer = setInterval(() => {
      setQueue(prev => sortQueue(prev));
    }, 60000); // Re-evaluate every minute
    return () => clearInterval(timer);
  }, []);

  const handleAddPatient = (patient) => {
    setQueue(prev => sortQueue([...prev, patient]));
  };

  const handleAdmitPatient = (patientId) => {
    setQueue(prev => prev.filter(p => p.id !== patientId));
  };

  return (
    <div className="app-container">
      <header className="app-header glass">
        <div className="logo-container">
          <ActivitySquare size={32} className="logo-icon text-accent" />
          <div>
            <h1>MedPriorite</h1>
            <p>Smart ER Triage System</p>
          </div>
        </div>
      </header>

      <main className="dashboard">
        <div className="left-panel">
          <RegistrationForm onAddPatient={handleAddPatient} />
        </div>
        <div className="right-panel">
          <QueueList queue={queue} onAdmitPatient={handleAdmitPatient} />
        </div>
      </main>
    </div>
  );
}

export default App;
