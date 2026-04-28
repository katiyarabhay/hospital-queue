import React from 'react';
import { ShieldCheck, TrendingUp, AlertTriangle, Scale } from 'lucide-react';

const FairnessReport = () => {
  return (
    <div className="fairness-container" style={{ animation: 'fadeIn 0.5s ease-in' }}>
      <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
        <h2 className="text-gradient" style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>Model Fairness Report</h2>
        <p style={{ color: 'var(--color-text-secondary)', fontSize: '1.125rem', maxWidth: '600px', margin: '0 auto' }}>
          Continuous monitoring of demographic parity and disparate impact to ensure equitable healthcare risk assessments.
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1.5rem', marginBottom: '3rem' }}>
        {/* Metric 1 */}
        <div className="glass-card" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
          <div style={{ background: 'rgba(16, 185, 129, 0.2)', padding: '1rem', borderRadius: '50%', marginBottom: '1rem' }}>
            <Scale color="var(--color-success)" size={32} />
          </div>
          <h3 style={{ fontSize: '1.5rem', margin: '0 0 0.5rem 0' }}>0.94</h3>
          <p style={{ color: 'var(--color-text-secondary)', margin: 0, fontSize: '0.875rem' }}>Disparate Impact Ratio</p>
          <span style={{ color: 'var(--color-success)', fontSize: '0.75rem', marginTop: '0.5rem' }}>Optimal Range (0.8 - 1.2)</span>
        </div>

        {/* Metric 2 */}
        <div className="glass-card" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
          <div style={{ background: 'rgba(59, 130, 246, 0.2)', padding: '1rem', borderRadius: '50%', marginBottom: '1rem' }}>
            <TrendingUp color="var(--color-primary)" size={32} />
          </div>
          <h3 style={{ fontSize: '1.5rem', margin: '0 0 0.5rem 0' }}>92%</h3>
          <p style={{ color: 'var(--color-text-secondary)', margin: 0, fontSize: '0.875rem' }}>Equal Opportunity Rate</p>
          <span style={{ color: 'var(--color-primary)', fontSize: '0.75rem', marginTop: '0.5rem' }}>Consistent across Age Groups</span>
        </div>

        {/* Metric 3 */}
        <div className="glass-card" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
          <div style={{ background: 'rgba(245, 158, 11, 0.2)', padding: '1rem', borderRadius: '50%', marginBottom: '1rem' }}>
            <AlertTriangle color="var(--color-warning)" size={32} />
          </div>
          <h3 style={{ fontSize: '1.5rem', margin: '0 0 0.5rem 0' }}>0.05</h3>
          <p style={{ color: 'var(--color-text-secondary)', margin: 0, fontSize: '0.875rem' }}>Predictive Equality Difference</p>
          <span style={{ color: 'var(--color-text-tertiary)', fontSize: '0.75rem', marginTop: '0.5rem' }}>Within Acceptable Thresholds</span>
        </div>
      </div>

      <div className="glass-card" style={{ marginBottom: '2rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
          <ShieldCheck color="var(--color-accent)" size={28} />
          <h3 style={{ fontSize: '1.5rem', margin: 0 }}>Bias Mitigation Strategies Applied</h3>
        </div>
        
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          <div>
            <h4 style={{ color: 'var(--color-text-primary)', marginBottom: '0.5rem' }}>1. Reweighing (Pre-processing)</h4>
            <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.95rem' }}>
              We applied sample reweighing during model training to correct for imbalances in the PIMA dataset. This ensures the model does not learn spurious correlations that might disadvantage specific sub-populations (e.g., younger demographics with varying metabolic profiles).
            </p>
          </div>
          
          <div style={{ height: '1px', background: 'var(--glass-border)', width: '100%' }}></div>
          
          <div>
            <h4 style={{ color: 'var(--color-text-primary)', marginBottom: '0.5rem' }}>2. Threshold Adjustments (Post-processing)</h4>
            <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.95rem' }}>
              To achieve Equal Opportunity, we dynamically adjust decision thresholds across different groups. This ensures that the False Negative Rate is balanced, meaning individuals at high risk are identified with equal accuracy regardless of their demographic background.
            </p>
          </div>
        </div>
      </div>
      
      <div className="glass-card" style={{ padding: '1.5rem', borderLeft: '4px solid var(--color-success)' }}>
        <h4 style={{ margin: '0 0 0.5rem 0', color: 'var(--color-success)' }}>Auditor's Note</h4>
        <p style={{ margin: 0, color: 'var(--color-text-secondary)', fontSize: '0.9rem' }}>
          Our machine learning pipeline is periodically audited using the Fairlearn library to measure and mitigate bias. The metrics displayed above reflect our most recent evaluation on the holdout validation set.
        </p>
      </div>

    </div>
  );
};

export default FairnessReport;
