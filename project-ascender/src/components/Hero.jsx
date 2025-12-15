import React, { useEffect, useState } from 'react';
import '../index.css';

const Hero = () => {
    const [scrollY, setScrollY] = useState(0);

    useEffect(() => {
        const handleScroll = () => setScrollY(window.scrollY);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <section className="hero-section" style={{
            position: 'relative',
            height: '100vh',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            overflow: 'hidden',
            perspective: '1000px'
        }}>
            {/* Background Elements */}
            <div className="hero-bg" style={{
                position: 'absolute',
                top: 0, left: 0, right: 0, bottom: 0,
                background: 'radial-gradient(circle at 50% 50%, #1a1a2e 0%, var(--bg-deep) 70%)',
                zIndex: -2
            }} />

            {/* The Silent Lift Visualization */}
            <div className="levitation-chamber" style={{
                position: 'relative',
                transform: `translateY(${scrollY * 0.5}px)`, // Parallax
                zIndex: 0
            }}>
                {/* The Server Rack (Object) */}
                <div className="server-rack" style={{
                    width: '200px',
                    height: '300px',
                    background: '#0f0f12',
                    border: '1px solid #333',
                    boxShadow: '0 20px 50px rgba(0,0,0,0.8)',
                    position: 'relative',
                    animation: 'float 6s ease-in-out infinite'
                }}>
                    {/* Server Lights */}
                    <div style={{ padding: '20px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
                        {[...Array(8)].map((_, i) => (
                            <div key={i} style={{
                                height: '4px',
                                background: i % 2 === 0 ? 'var(--accent-green)' : '#333',
                                width: '100%',
                                boxShadow: i % 2 === 0 ? '0 0 5px var(--accent-green)' : 'none'
                            }} />
                        ))}
                    </div>
                </div>

                {/* The Anti-Gravity Field (Underneath) */}
                <div className="gravity-field" style={{
                    position: 'absolute',
                    bottom: '-50px',
                    left: '50%',
                    transform: 'translateX(-50%)',
                    width: '300px',
                    height: '60px',
                    background: 'radial-gradient(ellipse at center, var(--primary-glow) 0%, transparent 70%)',
                    filter: 'blur(20px)',
                    opacity: 0.8,
                    animation: 'pulseField 4s ease-in-out infinite'
                }} />
            </div>

            {/* Content Overlay */}
            <div className="hero-content" style={{
                position: 'absolute',
                bottom: '15%',
                left: '50%',
                transform: 'translateX(-50%)',
                textAlign: 'center',
                zIndex: 10,
                width: '100%',
                padding: '0 20px'
            }}>
                <h1 className="text-glow" style={{ fontSize: '3rem', marginBottom: '1rem' }}>
                    PROJECT ASCENDER
                </h1>
                <p style={{ fontSize: '1.2rem', color: 'var(--text-muted)', marginBottom: '2rem', maxWidth: '600px', margin: '0 auto 2rem' }}>
                    Redefining Mass. Nullifying Gravity. <br />
                    <span style={{ color: 'var(--primary-blue)' }}>Status: T0 Milestone Achieved.</span>
                </p>
                <button style={{
                    background: 'transparent',
                    border: '1px solid var(--primary-blue)',
                    color: 'var(--primary-blue)',
                    padding: '12px 30px',
                    fontSize: '1rem',
                    fontFamily: 'var(--font-display)',
                    cursor: 'pointer',
                    textTransform: 'uppercase',
                    letterSpacing: '2px',
                    transition: 'all 0.3s ease'
                }}
                    onMouseOver={(e) => {
                        e.currentTarget.style.background = 'var(--primary-blue)';
                        e.currentTarget.style.color = '#000';
                        e.currentTarget.style.boxShadow = '0 0 20px var(--primary-glow)';
                    }}
                    onMouseOut={(e) => {
                        e.currentTarget.style.background = 'transparent';
                        e.currentTarget.style.color = 'var(--primary-blue)';
                        e.currentTarget.style.boxShadow = 'none';
                    }}
                >
                    Initialize ACSM
                </button>
            </div>

            <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
        }
        @keyframes pulseField {
          0%, 100% { opacity: 0.6; transform: translateX(-50%) scale(1); }
          50% { opacity: 1; transform: translateX(-50%) scale(1.1); }
        }
      `}</style>
        </section>
    );
};

export default Hero;
