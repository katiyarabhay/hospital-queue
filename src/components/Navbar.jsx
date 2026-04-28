import React from 'react';
import { Activity } from 'lucide-react';

const Navbar = ({ setCurrentView }) => {
  return (
    <nav style={{
      padding: '1rem 2rem',
      display: 'flex',
      alignItems: 'center',
      borderBottom: 'var(--glass-border)',
      background: 'rgba(11, 17, 32, 0.8)',
      backdropFilter: 'blur(8px)',
      position: 'sticky',
      top: 0,
      zIndex: 10
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
        <div style={{
          background: 'linear-gradient(135deg, var(--color-primary), var(--color-secondary))',
          padding: '0.5rem',
          borderRadius: 'var(--border-radius-sm)',
          display: 'flex'
        }}>
          <Activity size={24} color="white" />
        </div>
        <h1 style={{ fontSize: '1.25rem', margin: 0, fontWeight: 700 }}>
          Aequitas Health
        </h1>
      </div>
      
      <div style={{ marginLeft: 'auto', display: 'flex', gap: '1.5rem', fontSize: '0.875rem', fontWeight: 500, color: 'var(--color-text-secondary)' }}>
        <a href="#" onClick={(e) => { e.preventDefault(); setCurrentView('assessment'); }} style={{ color: 'var(--color-text-primary)', textDecoration: 'none' }}>Assessment</a>
        <a href="#" onClick={(e) => { e.preventDefault(); setCurrentView('methodology'); }} style={{ color: 'inherit', textDecoration: 'none' }}>Methodology</a>
        <a href="#" onClick={(e) => { e.preventDefault(); setCurrentView('fairness'); }} style={{ color: 'inherit', textDecoration: 'none' }}>Fairness Report</a>
      </div>
    </nav>
  );
};

export default Navbar;
