import React from 'react';
import '../index.css';

const phases = [
    {
        id: 'I',
        title: 'R&D & Validation',
        details: 'Finalize H-MGC geometry. T0 Milestone Achieved.',
        status: 'completed'
    },
    {
        id: 'II',
        title: 'Engineering & Industrialization',
        details: 'Miniaturization (PD-V1). A1 & C2 Metrics Met.',
        status: 'completed'
    },
    {
        id: 'III',
        title: 'Pilot Production',
        details: 'Batch of 50 units. 6-month field trials.',
        status: 'completed'
    },
    {
        id: 'IV',
        title: 'Mass Production Scale-Up',
        details: 'Target: 500 units/month. Global supply chain active.',
        status: 'active'
    },
    {
        id: 'V',
        title: 'Commercialization',
        details: 'B2B SDKs. Developer Support Ecosystem.',
        status: 'pending'
    }
];

const ProductionTimeline = () => {
    return (
        <section className="container" style={{ padding: '4rem 1rem' }}>
            <h2 style={{ textAlign: 'center', marginBottom: '3rem' }}>Production Roadmap</h2>

            <div style={{ maxWidth: '800px', margin: '0 auto', position: 'relative' }}>
                {/* Vertical Line */}
                <div style={{
                    position: 'absolute',
                    left: '20px',
                    top: 0,
                    bottom: 0,
                    width: '2px',
                    background: 'linear-gradient(to bottom, var(--accent-green) 60%, #333 100%)'
                }} />

                {phases.map((phase) => (
                    <div key={phase.id} style={{
                        marginBottom: '3rem',
                        paddingLeft: '60px',
                        position: 'relative'
                    }}>
                        {/* Dot */}
                        <div style={{
                            position: 'absolute',
                            left: '11px',
                            top: '5px',
                            width: '20px',
                            height: '20px',
                            borderRadius: '50%',
                            background: phase.status === 'active' ? 'var(--primary-blue)' :
                                phase.status === 'completed' ? 'var(--accent-green)' : '#333',
                            boxShadow: phase.status === 'active' ? '0 0 15px var(--primary-glow)' : 'none',
                            zIndex: 2
                        }} />

                        <div className={`glass-panel ${phase.status === 'active' ? 'active-phase' : ''}`} style={{
                            borderLeft: phase.status === 'active' ? '4px solid var(--primary-blue)' : '1px solid rgba(255,255,255,0.05)'
                        }}>
                            <h3 style={{
                                color: phase.status === 'active' ? 'var(--primary-blue)' : 'white',
                                fontSize: '1.5rem',
                                marginBottom: '0.5rem'
                            }}>
                                Phase {phase.id}: {phase.title}
                            </h3>
                            <p style={{ color: 'var(--text-muted)' }}>{phase.details}</p>
                            {phase.status === 'active' && (
                                <div style={{
                                    marginTop: '1rem',
                                    fontSize: '0.8rem',
                                    color: 'var(--primary-blue)',
                                    textTransform: 'uppercase',
                                    letterSpacing: '1px'
                                }}>
                                    ● Current Operational Status
                                </div>
                            )}
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default ProductionTimeline;
