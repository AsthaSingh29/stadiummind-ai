import React, { useState } from 'react';
import { ShieldAlert, Users, Compass, Activity, Brain } from 'lucide-react';

export default function CrowdHeatmap() {
  const [sliderVal, setSliderVal] = useState(0); // 0: Current, 1: +5 min, 2: +10 min, 3: +15 min

  // Predictions based on slider index
  const predictions = [
    {
      timeLabel: 'Current State',
      summary: 'High density observed near Gate A entrances and Concourse concessions. Rest of stadium is running within safe thresholds.',
      hotspots: ['Gate A Environs (80%)', 'Concourse Concessions (95%)'],
      gateLoads: { A: '#f59e0b', B: '#10b981', C: '#10b981', Concessions: '#ef4444' }
    },
    {
      timeLabel: '+5 Minutes (Match End Impending)',
      summary: 'Fans starting to gather near exit stairs. Sector B exits increasing in load. Transport hub queues forming.',
      hotspots: ['Exit Stairwells (75%)', 'Metro Line Shuttles (60%)'],
      gateLoads: { A: '#ef4444', B: '#f59e0b', C: '#10b981', Concessions: '#f59e0b' }
    },
    {
      timeLabel: '+10 Minutes (Final Whistle - Crowd Surge)',
      summary: 'Heavy load shift to all outer concourses. Gates A and D exits congested. Operations suggests activating extra gate corridors.',
      hotspots: ['Gate A Exits (95%)', 'Gate D Exits (90%)', 'Plaza Transit (85%)'],
      gateLoads: { A: '#7c3aed', B: '#ef4444', C: '#f59e0b', Concessions: '#10b981' } // Purple represents extreme overload
    },
    {
      timeLabel: '+15 Minutes (Outflow Peak)',
      summary: 'Maximum pressure on transit hubs. Gate flows starting to subside slightly, but parking exit routes experiencing major delays.',
      hotspots: ['North Parking Exits (95%)', 'Metro Shuttles (98%)'],
      gateLoads: { A: '#ef4444', B: '#ef4444', C: '#ef4444', Concessions: '#10b981' }
    }
  ];

  const activePred = predictions[sliderVal];

  return (
    <div className="grid-2" style={{ gridTemplateColumns: '2fr 1fr', gap: '20px' }}>
      
      {/* Stadium Heatmap Map */}
      <div className="glass-panel" style={{ display: 'flex', flexDirection: 'column' }}>
        <div className="panel-header">
          <h2 className="panel-title"><Activity size={18} /> Dynamic Crowd Heatmap</h2>
          <span style={{ fontSize: '0.8rem', color: 'var(--accent)', fontWeight: 700 }}>Telemetry Active</span>
        </div>

        {/* Heatmap Visual */}
        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', background: 'rgba(5,7,15,0.4)', borderRadius: '8px', padding: '15px' }}>
          <svg viewBox="0 0 500 400" className="stadium-svg">
            <defs>
              {/* Radial Heat glows */}
              <radialGradient id="glow-concessions" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor={activePred.gateLoads.Concessions} stopOpacity="0.8" />
                <stop offset="100%" stopColor="#05070f" stopOpacity="0" />
              </radialGradient>
              <radialGradient id="glow-gateA" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor={activePred.gateLoads.A} stopOpacity="0.8" />
                <stop offset="100%" stopColor="#05070f" stopOpacity="0" />
              </radialGradient>
              <radialGradient id="glow-gateB" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor={activePred.gateLoads.B} stopOpacity="0.8" />
                <stop offset="100%" stopColor="#05070f" stopOpacity="0" />
              </radialGradient>
              <radialGradient id="glow-gateC" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor={activePred.gateLoads.C} stopOpacity="0.8" />
                <stop offset="100%" stopColor="#05070f" stopOpacity="0" />
              </radialGradient>
            </defs>

            {/* Stadium Base Structure */}
            <ellipse cx="250" cy="200" rx="170" ry="120" fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="8" />
            <ellipse cx="250" cy="200" rx="140" ry="95" fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="12" />
            
            {/* Field */}
            <rect x="190" y="150" width="120" height="100" rx="2" fill="#0b240f" stroke="rgba(255,255,255,0.05)" />

            {/* Radial heat glow zones */}
            {/* Gate A (Top Center) */}
            <circle cx="250" cy="55" r="45" fill="url(#glow-gateA)" />
            {/* Concessions (Top Right) */}
            <circle cx="395" cy="70" r="50" fill="url(#glow-concessions)" />
            {/* Gate B (Right Center) */}
            <circle cx="410" cy="200" r="45" fill="url(#glow-glow-gateB)" />
            {/* Gate C (Bottom Center) */}
            <circle cx="250" cy="345" r="40" fill="url(#glow-gateC)" />

            {/* Standard Labels */}
            <text x="235" y="58" fill="#fff" fontSize="8" fontWeight="bold">GATE A</text>
            <text x="400" y="204" fill="#fff" fontSize="8" fontWeight="bold">GATE B</text>
            <text x="235" y="348" fill="#fff" fontSize="8" fontWeight="bold">GATE C</text>
            <text x="365" y="88" fill="#fff" fontSize="7" fontWeight="bold">CONCESSION</text>
          </svg>
        </div>

        {/* Heatmap Legend */}
        <div className="heatmap-legend" style={{ alignSelf: 'center', margin: '15px 0' }}>
          <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Low Load</span>
          <div className="legend-bar"></div>
          <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Extreme Peak</span>
        </div>

        {/* Predictive Timeline Slider */}
        <div style={{ marginTop: '10px', background: 'rgba(255,255,255,0.02)', padding: '15px', borderRadius: '8px', border: '1px solid rgba(255,255,255,0.05)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
            <span style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--primary)' }}>AI Crowd Outflow Predictor</span>
            <span style={{ fontSize: '0.8rem', color: 'var(--secondary)', fontWeight: 600 }}>{activePred.timeLabel}</span>
          </div>
          <input 
            type="range" 
            min="0" 
            max="3" 
            value={sliderVal}
            onChange={(e) => setSliderVal(parseInt(e.target.value))}
            style={{ width: '100%', cursor: 'pointer', accentColor: 'var(--primary)' }}
          />
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.7rem', color: 'var(--text-muted)', marginTop: '5px' }}>
            <span>Current Match</span>
            <span>+5 mins</span>
            <span>+10 mins (Whistle)</span>
            <span>+15 mins (Peak Exit)</span>
          </div>
        </div>
      </div>

      {/* AI Prediction Details */}
      <div className="glass-panel" style={{ display: 'flex', flexDirection: 'column' }}>
        <div className="panel-header">
          <h2 className="panel-title"><Brain size={18} /> Gemini Forecast</h2>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '15px', flexGrow: 1 }}>
          <div style={{ padding: '12px', background: 'rgba(157, 78, 221, 0.1)', border: '1px solid rgba(157, 78, 221, 0.2)', borderRadius: '6px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.8rem', fontWeight: 700, color: 'var(--secondary)', marginBottom: '5px' }}>
              <Brain size={14} /> AI Recommendation Engine
            </div>
            <p style={{ fontSize: '0.8rem', color: 'var(--text-main)', lineHeight: 1.4 }}>
              {activePred.summary}
            </p>
          </div>

          <div>
            <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase', display: 'block', marginBottom: '8px' }}>Predicted High-Load Zones</span>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
              {activePred.hotspots.map((h, i) => (
                <span key={i} style={{
                  fontSize: '0.75rem',
                  background: 'rgba(239, 68, 68, 0.1)',
                  border: '1px solid rgba(239, 68, 68, 0.3)',
                  color: '#ef4444',
                  padding: '4px 8px',
                  borderRadius: '12px',
                  fontWeight: 600
                }}>
                  {h}
                </span>
              ))}
            </div>
          </div>

          <div style={{ marginTop: 'auto', padding: '12px', background: 'rgba(255, 255, 255, 0.02)', borderRadius: '6px', fontSize: '0.8rem', border: '1px solid rgba(255, 255, 255, 0.05)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontWeight: 600, marginBottom: '6px' }}>
              <ShieldAlert size={14} className="text-[#00f2fe]" /> Security Advisory
            </div>
            <span style={{ color: 'var(--text-muted)' }}>
              During peak crowd surges (+10 to +15 mins), ensure all emergency exit routes are illuminated and volunteer intercom systems translate guidelines to English, Spanish, and French.
            </span>
          </div>
        </div>
      </div>

    </div>
  );
}
