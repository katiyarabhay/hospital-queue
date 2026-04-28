import React from 'react';

const Hero = () => {
  return (
    <section style={{ textAlign: 'center', margin: '2rem 0 4rem 0' }}>
      <h2 style={{ fontSize: '3rem', fontWeight: 700, marginBottom: '1rem', lineHeight: 1.1 }}>
        <span className="text-gradient">Equitable</span> Diabetes Risk Prediction
      </h2>
      <p style={{ fontSize: '1.25rem', color: 'var(--color-text-secondary)', maxWidth: '800px', margin: '0 auto', lineHeight: 1.6 }}>
        Advanced machine learning powered assessment designed with strict fairness constraints, 
        ensuring reliable and unbiased clinical decision support across all demographic groups.
      </p>
    </section>
  );
};

export default Hero;
