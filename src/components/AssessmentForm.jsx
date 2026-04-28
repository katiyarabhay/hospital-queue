import React, { useState } from 'react';

const AssessmentForm = ({ onSubmit, isDatasetLoaded }) => {
  const [formData, setFormData] = useState({
    gender: 'female', // Kept for fairness auditing
    pregnancies: 0,
    glucose: 120,
    bloodPressure: 70,
    skinThickness: 20,
    insulin: 80,
    bmi: 26,
    diabetesPedigreeFunction: 0.5,
    age: 30
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <div className="glass-card">
      <h3 style={{ fontSize: '1.25rem', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
        Patient Health Profile (PIMA Model)
      </h3>
      
      {!isDatasetLoaded && (
        <div style={{ padding: '1rem', background: 'rgba(255,165,0,0.1)', color: 'var(--color-warning)', borderRadius: '8px', marginBottom: '1rem' }}>
          Loading context from PIMA dataset...
        </div>
      )}
      
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
        
        {/* Fairness Proxy */}
        <div>
          <label>Gender (Fairness Audit Constraint)</label>
          <select name="gender" value={formData.gender} onChange={handleChange}>
            <option value="female">Female</option>
            <option value="male">Male</option>
            <option value="nonbinary">Non-binary</option>
          </select>
        </div>

        <div style={{ display: 'flex', gap: '1rem' }}>
          <div style={{ flex: 1 }}>
            <label>Age (years): {formData.age}</label>
            <input type="range" name="age" min="18" max="100" value={formData.age} onChange={handleChange} />
          </div>
          <div style={{ flex: 1 }}>
            <label>Pregnancies: {formData.pregnancies}</label>
            <input type="range" name="pregnancies" min="0" max="15" value={formData.pregnancies} onChange={handleChange} />
          </div>
        </div>

        <div>
           <label>Glucose (mg/dL): {formData.glucose}</label>
           <input type="range" name="glucose" min="40" max="250" value={formData.glucose} onChange={handleChange} />
        </div>

        <div>
           <label>BMI: {formData.bmi}</label>
           <input type="range" name="bmi" min="15" max="50" step="0.1" value={formData.bmi} onChange={handleChange} />
        </div>
        
        {/* Additional PIMA specific fields as numbers for varied input types */}
        <div style={{ display: 'flex', gap: '1rem' }}>
          <div style={{ flex: 1 }}>
            <label>Blood Pressure (mm Hg)</label>
            <input type="number" name="bloodPressure" value={formData.bloodPressure} onChange={handleChange} />
          </div>
          <div style={{ flex: 1 }}>
            <label>Skin Thickness (mm)</label>
            <input type="number" name="skinThickness" value={formData.skinThickness} onChange={handleChange} />
          </div>
        </div>

        <div style={{ display: 'flex', gap: '1rem' }}>
          <div style={{ flex: 1 }}>
            <label>Insulin (mu U/ml)</label>
            <input type="number" name="insulin" value={formData.insulin} onChange={handleChange} />
          </div>
          <div style={{ flex: 1 }}>
            <label>Diabetes Pedigree</label>
            <input type="number" step="0.01" name="diabetesPedigreeFunction" value={formData.diabetesPedigreeFunction} onChange={handleChange} />
          </div>
        </div>

        <button type="submit" style={{ marginTop: '1rem', padding: '0.75rem', fontSize: '1.1rem' }}>
          Calculate Risk & Audit
        </button>
      </form>
    </div>
  );
};

export default AssessmentForm;
