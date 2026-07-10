import React, { useState } from 'react';
import { useStadium } from '../context/StadiumContext';
import { Settings, ShieldAlert, Zap, Compass, AlertTriangle, EyeOff } from 'lucide-react';

export default function AdminPanel() {
  const { 
    simulationSpeed, setSimulationSpeed, 
    gates, setGates, 
    solarGeneration, setSolarGeneration,
    powerUsage, setPowerUsage,
    triggerSOS, resetEmergency, addLog, emergencyLevel
  } = useStadium();

  const [isAdminLoggedIn, setIsAdminLoggedIn] = useState(true);
  const [adminPass, setAdminPass] = useState('');

  const toggleGate = (id) => {
    setGates(prev => prev.map(g => {
      if (g.id === id) {
        const nextStatus = g.status === 'Open' ? 'Closed' : 'Open';
        const nextCrowd = nextStatus === 'Closed' ? 95 : 30;
        addLog(`Admin toggled ${g.name} status to ${nextStatus}`, 'warning');
        return { ...g, status: nextStatus, crowd: nextCrowd };
      }
      return g;
    }));
  };

  const triggerPowerDrop = () => {
    setSolarGeneration(105);
    setPowerUsage(94);
    addLog('Solar array grid drops. Generating emergency fuel offsets.', 'error');
    alert('Simulated solar failure! Solar contribution dropped to 105kW. Grid load spike registered.');
  };

  const handleLogin = (e) => {
    e.preventDefault();
    if (adminPass === 'fifa2026') {
      setIsAdminLoggedIn(true);
    } else {
      alert('Invalid admin credential codes.');
    }
  };

  if (!isAdminLoggedIn) {
    return (
      <div className="glass-panel" style={{ maxWidth: '400px', margin: '40px auto', padding: '30px' }}>
        <div style={{ textAlign: 'center', marginBottom: '20px' }}>
          <EyeOff size={40} className="text-[#9d4edd]" style={{ margin: '0 auto 10px', color: 'var(--secondary)' }} />
          <h2 style={{ fontSize: '1.25rem', fontWeight: 800 }}>Admin Shell Authorization</h2>
          <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '4px' }}>Authorized World Cup tournament managers only.</p>
        </div>

        <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
          <div>
            <label style={{ fontSize: '0.75rem', color: 'var(--text-muted)', display: 'block', marginBottom: '5px' }}>PASSCODE</label>
            <input 
              type="password" 
              className="chat-input" 
              placeholder="Enter passcode (hint: fifa2026)" 
              value={adminPass}
              onChange={(e) => setAdminPass(e.target.value)}
            />
          </div>

          <button type="submit" className="btn-primary" style={{ justifyContent: 'center' }}>
            Verify Passcode
          </button>
        </form>
      </div>
    );
  }

  return (
    <div className="grid-2" style={{ gap: '20px' }}>
      
      {/* Simulation & Hardware Control */}
      <div className="glass-panel" style={{ display: 'flex', flexDirection: 'column' }}>
        <div className="panel-header">
          <h2 className="panel-title"><Settings size={18} /> Simulation Control Panel</h2>
          <span style={{ fontSize: '0.8rem', color: 'var(--primary)' }}>Manager Mode</span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '15px', flexGrow: 1 }}>
          
          {/* Speed settings */}
          <div>
            <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', display: 'block', marginBottom: '8px' }}>TELEMETRY simulation speed</span>
            <div style={{ display: 'flex', gap: '8px' }}>
              {[
                { label: 'Pause', speed: 0 },
                { label: '1x Normal', speed: 1 },
                { label: '2x Speed', speed: 2 },
                { label: '5x Speed', speed: 5 }
              ].map((s) => (
                <button
                  key={s.speed}
                  className={`btn-secondary ${simulationSpeed === s.speed ? 'active' : ''}`}
                  style={{ padding: '8px 12px', fontSize: '0.8rem', borderColor: simulationSpeed === s.speed ? 'var(--primary)' : 'rgba(255,255,255,0.1)' }}
                  onClick={() => setSimulationSpeed(s.speed)}
                >
                  {s.label}
                </button>
              ))}
            </div>
          </div>

          {/* Gate Controls */}
          <div style={{ borderTop: '1px solid rgba(255,255,255,0.05)', paddingTop: '15px' }}>
            <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', display: 'block', marginBottom: '8px' }}>MANUAL GATE OVERRIDES</span>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '10px' }}>
              {gates.map((g) => (
                <button
                  key={g.id}
                  className="btn-secondary"
                  style={{ justifyContent: 'space-between', fontSize: '0.8rem', borderColor: g.status === 'Closed' ? '#ef4444' : 'rgba(255,255,255,0.1)' }}
                  onClick={() => toggleGate(g.id)}
                >
                  <span>{g.name}</span>
                  <span style={{ fontWeight: 700, color: g.status === 'Closed' ? '#ef4444' : 'var(--color-success)' }}>{g.status}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Log Out */}
          <button 
            className="btn-secondary" 
            style={{ marginTop: 'auto', alignSelf: 'flex-start', fontSize: '0.75rem', padding: '6px 12px' }}
            onClick={() => setIsAdminLoggedIn(false)}
          >
            Lock Admin Panel
          </button>
        </div>
      </div>

      {/* Stress Test Failures */}
      <div className="glass-panel" style={{ display: 'flex', flexDirection: 'column' }}>
        <div className="panel-header">
          <h2 className="panel-title" style={{ color: 'var(--color-warning)' }}><AlertTriangle size={18} /> Inject System Failures</h2>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', flexGrow: 1 }}>
          <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', lineHeight: 1.4 }}>
            Stress test the Operating System by manual hazard triggers. Gemini will compile alternative routes, and generate warnings.
          </p>

          <button 
            className="btn-secondary" 
            style={{ justifyContent: 'flex-start', padding: '12px', borderColor: 'rgba(245,158,11,0.2)' }}
            onClick={triggerPowerDrop}
          >
            <Zap size={16} className="text-[#f59e0b]" style={{ marginRight: '8px', color: '#f59e0b' }} />
            Trigger Solar Failure (Spike Grid Draw)
          </button>

          <button 
            className="btn-secondary" 
            style={{ justifyContent: 'flex-start', padding: '12px', borderColor: 'rgba(239,68,68,0.2)' }}
            onClick={() => {
              triggerSOS('Structural incident reported near Sector B exit ramp.');
              alert('Critical incident triggered! Egress pathways compiled and volunteer SOS notifications sent.');
            }}
          >
            <ShieldAlert size={16} style={{ marginRight: '8px', color: '#ef4444' }} />
            Inject Gate A Pedestrian Bottleneck
          </button>

          {emergencyLevel > 0 && (
            <button 
              className="btn-primary" 
              style={{ background: 'var(--color-success)', color: '#000', marginTop: 'auto', justifyContent: 'center' }}
              onClick={resetEmergency}
            >
              Resolve All Failures (Reset Normal State)
            </button>
          )}
        </div>
      </div>

    </div>
  );
}
