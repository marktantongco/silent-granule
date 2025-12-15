import React, { useState, useEffect } from 'react';
import '../index.css';

const LiveDashboard = () => {
    const [stability, setStability] = useState(100);
    const [logs, setLogs] = useState([]);
    const [output, setOutput] = useState(1.2);

    // Simulate data stream
    useEffect(() => {
        const interval = setInterval(() => {
            // Random fluctuation
            const fluc = (Math.random() - 0.5) * 0.2;
            setStability(prev => Math.min(100, Math.max(95, prev + fluc)));

            const powerFluc = (Math.random() - 0.5) * 0.01;
            setOutput(prev => Math.abs(prev + powerFluc));

            // Add logs occasionally
            if (Math.random() > 0.8) {
                const newLog = `ACSM: Correcting drift +${(Math.random() * 0.05).toFixed(4)}% @ ${(Date.now() % 10000)}ms`;
                setLogs(prev => [newLog, ...prev].slice(0, 5));
            }
        }, 100);

        return () => clearInterval(interval);
    }, []);

    return (
        <section className="container" style={{ padding: '4rem 1rem' }}>
            <h2 style={{ textAlign: 'center', marginBottom: '1rem' }}>Live Prototype Telemetry</h2>
            <p style={{ textAlign: 'center', color: 'var(--text-muted)', marginBottom: '3rem' }}>
                Real-time data stream from ACSM-P1 (Simulated Sandbox Access)
            </p>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>

                {/* Visualizer */}
                <div className="glass-panel" style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    minHeight: '300px',
                    position: 'relative',
                    overflow: 'hidden'
                }}>
                    {/* Rotating Coil Representation */}
                    <div style={{
                        width: '150px',
                        height: '150px',
                        borderRadius: '50%',
                        border: '4px dashed var(--primary-blue)',
                        animation: 'spin 4s linear infinite',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center'
                    }}>
                        <div style={{
                            width: '100px',
                            height: '100px',
                            borderRadius: '50%',
                            border: '2px dotted var(--accent-green)',
                            animation: 'spin 2s linear infinite reverse'
                        }} />
                    </div>

                    <div style={{ position: 'absolute', bottom: '20px', left: '20px', fontSize: '0.8rem', fontFamily: 'monospace' }}>
                        Output: {output.toFixed(4)} Teslas
                    </div>

                    <style>{`
             @keyframes spin { 100% { transform: rotate(360deg); } }
           `}</style>
                </div>

                {/* Data Feed */}
                <div className="glass-panel" style={{ display: 'flex', flexDirection: 'column' }}>
                    <div style={{ marginBottom: '2rem' }}>
                        <h4 style={{ color: 'var(--text-muted)', marginBottom: '0.5rem' }}>Field Stability Delta (FSD)</h4>
                        <div style={{
                            height: '10px',
                            background: '#333',
                            borderRadius: '5px',
                            overflow: 'hidden',
                            position: 'relative'
                        }}>
                            <div style={{
                                width: `${stability}%`,
                                background: stability > 98 ? 'var(--accent-green)' : 'var(--primary-blue)',
                                height: '100%',
                                transition: 'width 0.1s linear'
                            }} />
                        </div>
                        <div style={{ textAlign: 'right', marginTop: '0.5rem', fontFamily: 'monospace' }}>
                            {stability.toFixed(3)}% STABLE
                        </div>
                    </div>

                    <div style={{ flex: 1, background: 'rgba(0,0,0,0.3)', padding: '1rem', borderRadius: '4px', fontFamily: 'monospace', fontSize: '0.8rem' }}>
                        <h5 style={{ color: 'var(--text-muted)', borderBottom: '1px solid #333', paddingBottom: '0.5rem', marginBottom: '0.5rem' }}>ACSM Log Stream</h5>
                        {logs.map((log, i) => (
                            <div key={i} style={{ marginBottom: '0.2rem', color: i === 0 ? 'white' : 'gray' }}>
                                &gt; {log}
                            </div>
                        ))}
                    </div>
                </div>

            </div>
        </section>
    );
};

export default LiveDashboard;
