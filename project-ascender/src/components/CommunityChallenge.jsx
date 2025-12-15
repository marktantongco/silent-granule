import React, { useState } from 'react';
import '../index.css';

const CommunityChallenge = () => {
    const [input, setInput] = useState('');

    return (
        <section className="container" style={{ padding: '4rem 1rem 8rem' }}>
            <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
                <h2 style={{ fontSize: '3rem', marginBottom: '1rem' }}>What Would You Lift?</h2>
                <p style={{ color: 'var(--text-muted)', fontSize: '1.2rem' }}>
                    We have the power. You have the imagination.
                </p>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '3rem' }}>

                {/* Challenge Form */}
                <div className="glass-panel">
                    <h3 style={{ marginBottom: '1rem' }}>Submit Your Challenge</h3>
                    <p style={{ color: 'var(--text-muted)', marginBottom: '2rem' }}>
                        Propose a payload class for the ACSM-P1. The most ambitious ideas will be simulated.
                    </p>
                    <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                        <input
                            type="text"
                            placeholder="e.g., A freight train, The Golden Gate Bridge..."
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            style={{
                                flex: 1,
                                padding: '1rem',
                                background: 'rgba(0,0,0,0.5)',
                                border: '1px solid #333',
                                color: 'white',
                                borderRadius: '4px',
                                fontFamily: 'var(--font-body)'
                            }}
                        />
                        <button style={{
                            background: 'var(--primary-blue)',
                            color: 'black',
                            border: 'none',
                            padding: '1rem 2rem',
                            fontWeight: 'bold',
                            cursor: 'pointer',
                            textTransform: 'uppercase'
                        }}>
                            Submit
                        </button>
                    </div>
                </div>

                {/* Developer Sandbox Teaser */}
                <div className="glass-panel" style={{ fontFamily: 'monospace', fontSize: '0.9rem' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem', borderBottom: '1px solid #333', paddingBottom: '0.5rem' }}>
                        <span style={{ color: 'var(--accent-green)' }}>bash</span>
                        <span style={{ color: 'var(--text-muted)' }}>developer_sandbox.sh</span>
                    </div>

                    <div style={{ color: '#a5b3ce' }}>
                        <p><span style={{ color: '#c678dd' }}>import</span> ACSM <span style={{ color: '#c678dd' }}>from</span> '@google/anti-gravity';</p>
                        <p><br /></p>
                        <p><span style={{ color: '#e06c75' }}>const</span> payload = <span style={{ color: '#98c379' }}>new</span> Payload(100, 'kg');</p>
                        <p><br /></p>
                        <p><span style={{ color: '#61afef' }}>async function</span> lift() &#123;</p>
                        <p>&nbsp;&nbsp;<span style={{ color: '#e06c75' }}>await</span> ACSM.initialize();</p>
                        <p>&nbsp;&nbsp;ACSM.setTargetElevation(5.0); <span style={{ color: '#5c6370' }}>// meters</span></p>
                        <p>&nbsp;&nbsp;<span style={{ color: '#e06c75' }}>return</span> ACSM.stabilize();</p>
                        <p>&#125;</p>
                    </div>

                    <div style={{ marginTop: '2rem', textAlign: 'right' }}>
                        <a href="#" style={{ fontSize: '0.8rem', color: 'var(--primary-blue)' }}>Request SDK Access &rarr;</a>
                    </div>
                </div>

            </div>
        </section>
    );
};

export default CommunityChallenge;
