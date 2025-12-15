import React from 'react';
import '../index.css';

const TechSpecs = () => {
    return (
        <section className="container" style={{ padding: '4rem 1rem' }}>
            <h2 style={{ textAlign: 'center', marginBottom: '3rem', fontSize: '2.5rem' }}>
                Core Architecture <span style={{ color: 'var(--primary-blue)' }}>(ACSM)</span>
            </h2>

            {/* Metrics Grid */}
            <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
                gap: '2rem',
                marginBottom: '4rem'
            }}>
                <div className="glass-panel" style={{ textAlign: 'center' }}>
                    <h3 style={{ fontSize: '3rem', color: 'var(--accent-green)', marginBottom: '0.5rem' }}>100 kg</h3>
                    <p style={{ color: 'var(--text-muted)' }}>T0: Payload Sustained</p>
                </div>
                <div className="glass-panel" style={{ textAlign: 'center' }}>
                    <h3 style={{ fontSize: '3rem', color: 'var(--primary-blue)', marginBottom: '0.5rem' }}>&lt; 5ms</h3>
                    <p style={{ color: 'var(--text-muted)' }}>A1: Response Latency</p>
                </div>
                <div className="glass-panel" style={{ textAlign: 'center' }}>
                    <h3 style={{ fontSize: '3rem', color: 'var(--accent-green)', marginBottom: '0.5rem' }}>99.99%</h3>
                    <p style={{ color: 'var(--text-muted)' }}>Stability Confidence</p>
                </div>
            </div>

            {/* Process Flow Visualization */}
            <div className="glass-panel">
                <h3 style={{ marginBottom: '2rem', borderBottom: '1px solid var(--glass-border)', paddingBottom: '1rem' }}>
                    AI Control & Stabilization Loop
                </h3>

                <div className="process-flow" style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    flexWrap: 'wrap',
                    gap: '1rem'
                }}>
                    {['Senors (Input)', 'LSTM (Predict)', 'DRL Agent (Decide)', 'H-MGC (Act)'].map((step, index) => (
                        <React.Fragment key={index}>
                            <div style={{
                                background: 'rgba(255,255,255,0.05)',
                                padding: '1.5rem',
                                borderRadius: '8px',
                                border: '1px solid var(--primary-blue)',
                                textAlign: 'center',
                                flex: '1',
                                minWidth: '150px'
                            }}>
                                <div style={{ fontSize: '0.8rem', textTransform: 'uppercase', color: 'var(--text-muted)' }}>
                                    Step {index + 1}
                                </div>
                                <div style={{ fontWeight: 'bold', fontSize: '1.2rem', marginTop: '0.5rem' }}>
                                    {step}
                                </div>
                            </div>
                            {index < 3 && (
                                <div style={{ fontSize: '2rem', color: 'var(--primary-blue)', display: window.innerWidth < 768 ? 'none' : 'block' }}>
                                    &rarr;
                                </div>
                            )}
                        </React.Fragment>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default TechSpecs;
