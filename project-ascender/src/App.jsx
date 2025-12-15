import React from 'react';
import './index.css';

// Components will be imported here as they are built
import Hero from './components/Hero';
import TechSpecs from './components/TechSpecs';
import LiveDashboard from './components/LiveDashboard';
import ProductionTimeline from './components/ProductionTimeline';
import CommunityChallenge from './components/CommunityChallenge';

function App() {
  return (
    <div className="app-container">
      {/* Navigation / Header could go here */}

      <main>
        <Hero />
        <TechSpecs />
        <LiveDashboard />
        <ProductionTimeline />
        <CommunityChallenge />
      </main>

      <footer className="glass-panel" style={{ marginTop: '4rem', textAlign: 'center' }}>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
          &copy; 2025 Google Anti-Gravity Project (Ascender). Restricted Access: Level 5.
        </p>
      </footer>
    </div>
  );
}

export default App;
