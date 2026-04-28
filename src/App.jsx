import React, { useState, useEffect } from 'react';
import './index.css';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import AssessmentForm from './components/AssessmentForm';
import Dashboard from './components/Dashboard';
import Methodology from './components/Methodology';
import FairnessReport from './components/FairnessReport';

function App() {
  const [currentView, setCurrentView] = useState('assessment');
  const [patientData, setPatientData] = useState(null);
  const [datasetCache, setDatasetCache] = useState(null);

  // Fetch PIMA Dataset on mount to build local contextual stats
  useEffect(() => {
    fetch('https://raw.githubusercontent.com/jbrownlee/Datasets/master/pima-indians-diabetes.data.csv')
      .then(res => res.text())
      .then(csv => {
        const rows = csv.trim().split('\n').map(row => row.split(',').map(Number));
        // Calculate basic medians for comparison in our client-side heuristic
        const gluIdx = 1;
        const bmiIdx = 5;
        const ageIdx = 7;
        const glucoseSum = rows.reduce((acc, row) => acc + (row[gluIdx] > 0 ? row[gluIdx] : 120), 0);
        
        setDatasetCache({
          avgGlucose: glucoseSum / rows.length,
          totalRows: rows.length
        });
      })
      .catch(err => console.error("Error loading PIMA dataset:", err));
  }, []);

  const handleAssessmentSubmit = (data) => {
    // Basic Heuristic Logistic Regression mock using PIMA variables
    // Coefs approximate relative feature importance in PIMA: Glucose & BMI are highly predictive
    const d = {
      preg: parseFloat(data.pregnancies),
      gluc: parseFloat(data.glucose),
      bp: parseFloat(data.bloodPressure),
      skin: parseFloat(data.skinThickness),
      ins: parseFloat(data.insulin),
      bmi: parseFloat(data.bmi),
      dpf: parseFloat(data.diabetesPedigreeFunction),
      age: parseFloat(data.age)
    };

    // Very naive scoring function returning 0-100%
    const scoreRaw = (d.gluc * 0.4) + (d.bmi * 0.8) + (d.age * 0.5) + (d.preg * 1.5) + (d.dpf * 10);
    // Sigmoid mock
    const sigmoid = 1 / (1 + Math.exp(-(scoreRaw - 100) / 25));
    const finalRiskScore = sigmoid * 100;

    // Attribute feature importance based on standard regression deviations
    const rawWeights = [
      { feature: 'Glucose', weight: (d.gluc / 200) * 0.4 },
      { feature: 'BMI', weight: (d.bmi / 50) * 0.25 },
      { feature: 'Age', weight: (d.age / 100) * 0.15 },
      { feature: 'Pedigree Function', weight: Math.min(d.dpf, 2) * 0.1 },
      { feature: 'Pregnancies', weight: (d.preg / 10) * 0.1 }
    ];
    
    // Normalize weights to sum to 1
    const totalW = rawWeights.reduce((acc, w) => acc + w.weight, 0);
    const mockFeatureImportance = rawWeights.map(w => ({
      feature: w.feature,
      weight: w.weight / totalW
    })).sort((a, b) => b.weight - a.weight);

    setPatientData({
      ...data,
      riskScore: finalRiskScore,
      features: mockFeatureImportance,
      datasetContext: datasetCache
    });
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <Navbar setCurrentView={setCurrentView} />
      
      <main style={{ flex: 1, padding: '2rem 1rem', maxWidth: '1200px', margin: '0 auto', width: '100%' }}>
        {currentView === 'assessment' && (
          <>
            <Hero />
            
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
              gap: '2rem',
              marginTop: '3rem'
            }}>
              <AssessmentForm onSubmit={handleAssessmentSubmit} isDatasetLoaded={!!datasetCache} />
              <Dashboard patientData={patientData} />
            </div>
          </>
        )}
        
        {currentView === 'methodology' && <Methodology />}
        {currentView === 'fairness' && <FairnessReport />}
      </main>
      
      <footer style={{ textAlign: 'center', padding: '2rem', color: 'var(--color-text-tertiary)', fontSize: '0.875rem' }}>
        <p>&copy; 2026 Aequitas Health. PIMA Indians Diabetes Dataset Integrated.</p>
      </footer>
    </div>
  );
}

export default App;
