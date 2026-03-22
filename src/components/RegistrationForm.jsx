import React, { useState } from 'react';
import { UserPlus, Activity, Clock, FileText } from 'lucide-react';
import { calculateBasePriority } from '../logic/PriorityQueue';

export default function RegistrationForm({ onAddPatient }) {
  const [formData, setFormData] = useState({
    name: '',
    age: '',
    emergencyLevel: 5,
    symptoms: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.age) return;
    
    const newPatient = {
      id: crypto.randomUUID(),
      ...formData,
      age: parseInt(formData.age, 10),
      emergencyLevel: parseInt(formData.emergencyLevel, 10),
      checkInTime: Date.now()
    };
    
    // Calculate and associate a static base score
    newPatient.baseScore = calculateBasePriority(newPatient);
    
    onAddPatient(newPatient);
    
    // Reset form
    setFormData({
      name: '',
      age: '',
      emergencyLevel: 5,
      symptoms: ''
    });
  };

  return (
    <div className="card registration-card glass">
      <div className="card-header">
        <UserPlus className="icon" />
        <h2>Register Patient</h2>
      </div>
      <form onSubmit={handleSubmit} className="form-container">
        
        <div className="form-group">
          <label htmlFor="name">Patient Name</label>
          <input 
            type="text" 
            id="name" 
            name="name" 
            placeholder="John Doe"
            value={formData.name}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="age">Age</label>
          <input 
            type="number" 
            id="age" 
            name="age" 
            placeholder="35"
            value={formData.age}
            onChange={handleChange}
            min="0"
            max="120"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="symptoms">Symptoms</label>
          <textarea 
            id="symptoms" 
            name="symptoms" 
            placeholder="e.g. Fever, chest pain, headache..."
            value={formData.symptoms}
            onChange={handleChange}
            rows="3"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="emergencyLevel">
            <span style={{display: 'flex', alignItems: 'center', gap: '0.5rem'}}>
              Emergency Level: {formData.emergencyLevel}
              <Activity className="icon-small" />
            </span>
          </label>
          <input 
            type="range" 
            id="emergencyLevel" 
            name="emergencyLevel" 
            min="1" 
            max="10" 
            value={formData.emergencyLevel}
            onChange={handleChange}
            className="slider"
          />
          <div className="slider-labels">
            <span>Low</span>
            <span>Critical</span>
          </div>
        </div>

        <button type="submit" className="btn btn-primary w-full">
          Add to Queue
        </button>
      </form>
    </div>
  );
}
