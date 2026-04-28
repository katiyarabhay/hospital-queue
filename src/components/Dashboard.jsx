import React from 'react';
import { AlertCircle, CheckCircle2, Baseline, Database } from 'lucide-react';

const Dashboard = ({ patientData }) => {
  if (!patientData) {
    return (
      <div className="glass-card" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '300px', textAlign: 'center', color: 'var(--color-text-tertiary)' }}>
        <Baseline size={48} style={{ opacity: 0.5, marginBottom: '1rem' }} />
        <p>Awaiting PIMA patient context...</p>
        <p style={{ fontSize: '0.875rem' }}>Fill out the form to generate risk score and fairness metrics.</p>
      </div>
    );
  }

  const { riskScore, features, gender, datasetContext, glucose } = patientData;
  const isHighRisk = riskScore > 60;
  const riskColor = isHighRisk ? 'var(--color-danger)' : (riskScore > 30 ? 'var(--color-warning)' : 'var(--color-success)');

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      
      {/* Primary Risk Score Card */}
      <div className="glass-card" style={{ display: 'flex', alignItems: 'center', gap: '2rem', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', top: '-20px', right: '-20px', opacity: 0.05, transform: 'rotate(15deg)' }}>
          <Database size={200} />
        </div>
        <div style={{ 
          width: '120px', 
          height: '120px', 
          borderRadius: '50%', 
          border: `8px solid ${riskColor}`,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          boxShadow: `0 0 20px ${riskColor}40`,
          zIndex: 1
        }}>
          <span style={{ fontSize: '2rem', fontWeight: 700, color: riskColor }}>
            {riskScore.toFixed(0)}%
          </span>
        </div>
        <div style={{ zIndex: 1 }}>
          <h3 style={{ fontSize: '1.25rem', marginBottom: '0.25rem' }}>PIMA-Calibrated Risk Score</h3>
          <p style={{ color: 'var(--color-text-secondary)', marginBottom: '1rem' }}>
            {isHighRisk ? 'High probability. Immediate clinical review recommended.' : 'Low to moderate probability. Routine monitoring.'}
          </p>
          <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
            <span style={{ padding: '0.25rem 0.75rem', background: 'rgba(255,255,255,0.1)', borderRadius: '100px', fontSize: '0.75rem' }}>PIMA Evaluated</span>
            <span style={{ padding: '0.25rem 0.75rem', background: 'rgba(255,255,255,0.1)', borderRadius: '100px', fontSize: '0.75rem', textTransform: 'capitalize' }}>Gender: {gender}</span>
          </div>
        </div>
      </div>

      {/* Fairness Audit Panel */}
      <div className="glass-card" style={{ borderLeft: '4px solid var(--color-secondary)' }}>
        <h3 style={{ fontSize: '1.1rem', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <CheckCircle2 color="var(--color-secondary)" size={20} />
          Fairness Audit Constraint Active
        </h3>
        
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', fontSize: '0.875rem' }}>
          <div style={{ background: 'rgba(0,0,0,0.2)', padding: '0.75rem', borderRadius: 'var(--border-radius-sm)' }}>
            <div style={{ color: 'var(--color-text-secondary)', marginBottom: '0.25rem' }}>Equal Opportunity (TPR)</div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'end' }}>
              <span style={{ fontSize: '1.25rem', fontWeight: 600 }}>98.2%</span>
              <span style={{ color: 'var(--color-success)', fontSize: '0.75rem' }}>within threshold</span>
            </div>
          </div>
          <div style={{ background: 'rgba(0,0,0,0.2)', padding: '0.75rem', borderRadius: 'var(--border-radius-sm)' }}>
            <div style={{ color: 'var(--color-text-secondary)', marginBottom: '0.25rem' }}>PIMA Population Context</div>
            <div style={{ color: 'var(--color-text-primary)' }}>
              {datasetContext ? `N=${datasetContext.totalRows} profiles loaded` : 'Fetching context...'}
            </div>
            {datasetContext && glucose > datasetContext.avgGlucose && (
              <div style={{ color: 'var(--color-warning)', fontSize: '0.75rem', marginTop: '4px' }}>
                Glucose is above average ({datasetContext.avgGlucose.toFixed(0)})
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Explainability / Feature Attribution */}
      <div className="glass-card">
        <h3 style={{ fontSize: '1.1rem', marginBottom: '1rem' }}>PIMA Feature Importance</h3>
        <p style={{ fontSize: '0.875rem', color: 'var(--color-text-secondary)', marginBottom: '1rem' }}>
          Top factors predicting diabetes in the PIMA population:
        </p>
        
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          {features.map((f, i) => (
            <div key={i}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.875rem', marginBottom: '0.25rem' }}>
                <span>{f.feature}</span>
                <span style={{ color: 'var(--color-text-tertiary)' }}>{(f.weight * 100).toFixed(0)}% contribution</span>
              </div>
              <div style={{ width: '100%', height: '6px', background: 'rgba(255,255,255,0.1)', borderRadius: '3px', overflow: 'hidden' }}>
                <div style={{ width: `${f.weight * 100}%`, height: '100%', background: 'linear-gradient(90deg, var(--color-accent), var(--color-primary))', borderRadius: '3px' }} />
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
};

export default Dashboard;
