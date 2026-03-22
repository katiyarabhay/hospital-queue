import React, { useState, useEffect } from 'react';
import { getDynamicPriority } from '../logic/PriorityQueue';
import { Clock, ShieldAlert, CheckCircle, HeartPulse, User } from 'lucide-react';

export default function QueueList({ queue, onAdmitPatient }) {
  const [now, setNow] = useState(Date.now());

  // Force re-render every minute to update wait times and priority optionally
  useEffect(() => {
    const timer = setInterval(() => setNow(Date.now()), 60000);
    return () => clearInterval(timer);
  }, []);

  if (queue.length === 0) {
    return (
      <div className="card queue-card empty-state glass">
        <HeartPulse size={48} className="empty-icon" />
        <h3>No Patients in Queue</h3>
        <p>The queue is currently empty. Add a patient to get started.</p>
      </div>
    );
  }

  return (
    <div className="card queue-card glass">
      <div className="card-header">
        <ShieldAlert className="icon" />
        <h2>Priority Queue</h2>
        <span className="badge">{queue.length} Waitlist</span>
      </div>
      
      <div className="queue-list">
        {queue.map((patient, index) => {
          const waitTimeMins = Math.floor((now - patient.checkInTime) / 60000);
          const priorityScore = getDynamicPriority(patient);
          
          let priorityClass = 'priority-low';
          if (priorityScore >= 80) priorityClass = 'priority-critical';
          else if (priorityScore >= 50) priorityClass = 'priority-high';
          else if (priorityScore >= 30) priorityClass = 'priority-medium';

          return (
            <div key={patient.id} className={`queue-item ${priorityClass}`} style={{animationDelay: `${index * 0.1}s`}}>
              <div className="item-rank">
                #{index + 1}
              </div>
              <div className="item-details">
                <div className="item-header">
                  <h4>{patient.name}</h4>
                  <span className={`status-badge ${priorityClass}-badge`}>
                    Score: {priorityScore}
                  </span>
                </div>
                <div className="item-metadata">
                  <span><User size={14} /> {patient.age} yrs</span>
                  <span><Clock size={14} /> Wait: {waitTimeMins} m</span>
                </div>
                <p className="item-symptoms">{patient.symptoms}</p>
              </div>
              <div className="item-action">
                <button 
                  onClick={() => onAdmitPatient(patient.id)} 
                  className="btn btn-icon btn-success"
                  title="Admit Patient"
                >
                  <CheckCircle size={20} />
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
