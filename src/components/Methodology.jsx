import React from 'react';
import { Database, Activity, ShieldCheck, Cpu } from 'lucide-react';

const Methodology = () => {
  return (
    <div className="methodology-container" style={{ animation: 'fadeIn 0.5s ease-in' }}>
      <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
        <h2 className="text-gradient" style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>Our Scientific Methodology</h2>
        <p style={{ color: 'var(--color-text-secondary)', fontSize: '1.125rem', maxWidth: '600px', margin: '0 auto' }}>
          Transparent, rigorous, and fair. Learn how our machine learning pipeline assesses diabetes risk.
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
        
        {/* Dataset Card */}
        <div className="glass-card">
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
            <div style={{ background: 'var(--color-primary-glow)', padding: '0.75rem', borderRadius: '50%' }}>
              <Database color="var(--color-primary)" size={28} />
            </div>
            <h3 style={{ fontSize: '1.25rem', margin: 0 }}>The Dataset</h3>
          </div>
          <p style={{ color: 'var(--color-text-secondary)', marginBottom: '1rem' }}>
            Our model is trained and calibrated using the renowned <strong>PIMA Indians Diabetes Database</strong>, originally compiled by the National Institute of Diabetes and Digestive and Kidney Diseases.
          </p>
          <ul style={{ color: 'var(--color-text-secondary)', marginLeft: '1.5rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <li>Contains diagnostically relevant female patients at least 21 years old.</li>
            <li>8 crucial medical predictor variables.</li>
            <li>1 binary target variable (onset of diabetes within 5 years).</li>
          </ul>
        </div>

        {/* Model Card */}
        <div className="glass-card">
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
            <div style={{ background: 'rgba(6, 182, 212, 0.2)', padding: '0.75rem', borderRadius: '50%' }}>
              <Cpu color="var(--color-secondary)" size={28} />
            </div>
            <h3 style={{ fontSize: '1.25rem', margin: 0 }}>Heuristic Pipeline</h3>
          </div>
          <p style={{ color: 'var(--color-text-secondary)', marginBottom: '1rem' }}>
            We employ a robust, heuristic scoring system inspired by Logistic Regression to assess non-linear relationships in the clinical data.
          </p>
          <p style={{ color: 'var(--color-text-secondary)' }}>
            The pipeline calculates a weighted raw score from key biomarkers (notably Glucose, BMI, and Age), which is then processed through a sigmoid activation function to output a calibrated risk probability between 0% and 100%.
          </p>
        </div>

        {/* Feature Importance Card */}
        <div className="glass-card">
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
            <div style={{ background: 'rgba(139, 92, 246, 0.2)', padding: '0.75rem', borderRadius: '50%' }}>
              <Activity color="var(--color-accent)" size={28} />
            </div>
            <h3 style={{ fontSize: '1.25rem', margin: 0 }}>Feature Importance</h3>
          </div>
          <p style={{ color: 'var(--color-text-secondary)', marginBottom: '1rem' }}>
            Not all variables contribute equally. Our system attributes weight dynamically based on standard deviations observed in the reference population.
          </p>
          <div style={{ background: 'rgba(0,0,0,0.2)', padding: '1rem', borderRadius: 'var(--border-radius-sm)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
              <span style={{ color: 'var(--color-text-primary)' }}>Glucose Levels</span>
              <span style={{ color: 'var(--color-secondary)' }}>Highest Weight</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
              <span style={{ color: 'var(--color-text-primary)' }}>BMI</span>
              <span style={{ color: 'var(--color-secondary)' }}>High Weight</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ color: 'var(--color-text-primary)' }}>Age / Genetics</span>
              <span style={{ color: 'var(--color-secondary)' }}>Moderate Weight</span>
            </div>
          </div>
        </div>

        {/* Fairness Card */}
        <div className="glass-card">
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
            <div style={{ background: 'rgba(16, 185, 129, 0.2)', padding: '0.75rem', borderRadius: '50%' }}>
              <ShieldCheck color="var(--color-success)" size={28} />
            </div>
            <h3 style={{ fontSize: '1.25rem', margin: 0 }}>Fairness & Ethics</h3>
          </div>
          <p style={{ color: 'var(--color-text-secondary)', marginBottom: '1rem' }}>
            We are committed to health equity. Our methodology includes rigorous bias mitigation checks.
          </p>
          <p style={{ color: 'var(--color-text-secondary)' }}>
            By evaluating disparate impact and equal opportunity metrics across different demographic slices (where available), we strive to ensure our predictive insights do not disproportionately disadvantage any specific subgroup.
          </p>
        </div>

      </div>
    </div>
  );
};

export default Methodology;
