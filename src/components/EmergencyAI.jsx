import React, { useState } from 'react';
import { useStadium } from '../context/StadiumContext';
import { AlertOctagon, HelpCircle, Navigation, ShieldCheck, HeartPulse, Sparkles } from 'lucide-react';

export default function EmergencyAI() {
  const { emergencyLevel, triggerSOS, resetEmergency, activeAlert } = useStadium();
  const [selectedIncident, setSelectedIncident] = useState('fire');

  const emergencies = [
    { id: 'fire', label: 'Local Fire Alert', desc: 'Localized smoke/flames detected in concession corridor.', zone: 'Section B (Concourse)' },
    { id: 'stampede', label: 'Crowd Congestion (Stampede Hazard)', desc: 'Gate bottlenecking with dangerous crowd density.', zone: 'Gate A Turnstiles' },
    { id: 'medical', label: 'Cardiac/Trauma Incident', desc: 'Critical medical trauma requiring rapid paramedic team dispatch.', zone: 'Section 108 Row 12' },
    { id: 'child', label: 'Amber Alert / Missing Child', desc: 'Report of separated 7-year-old child wearing red shirt.', zone: 'Gate B Exit Gate' }
  ];

  const activeEmergency = emergencies.find(e => e.id === selectedIncident);

  const handleTrigger = () => {
    triggerSOS(`${activeEmergency.label} in ${activeEmergency.zone}`);
  };

  return (
    <div className="grid-2" style={{ gap: '20px' }}>
      
      {/* Incident Selection Panel */}
      <div className="glass-panel" style={{ display: 'flex', flexDirection: 'column' }}>
        <div className="panel-header">
          <h2 className="panel-title" style={{ color: '#ef4444' }}><AlertOctagon size={18} /> Emergency Control Center</h2>
          <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Operations Authorized Only</span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '15px', flexGrow: 1 }}>
          <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
            Select an incident type. The AI engine will dynamically generate localized evacuation mapping and announce it across multilingual channels instantly.
          </p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {emergencies.map((e) => (
              <div 
                key={e.id} 
                onClick={() => setSelectedIncident(e.id)}
                style={{
                  padding: '12px 16px',
                  background: selectedIncident === e.id ? 'rgba(239, 68, 68, 0.1)' : 'rgba(255,255,255,0.01)',
                  border: selectedIncident === e.id ? '1px solid #ef4444' : '1px solid rgba(255,255,255,0.05)',
                  borderRadius: '8px',
                  cursor: 'pointer',
                  transition: '0.2s'
                }}
              >
                <div style={{ fontWeight: 700, fontSize: '0.9rem', color: selectedIncident === e.id ? '#ef4444' : '#fff' }}>{e.label}</div>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '4px' }}>{e.desc}</div>
              </div>
            ))}
          </div>

          <div style={{ display: 'flex', gap: '10px', marginTop: '10px' }}>
            <button className="sos-trigger-btn" onClick={handleTrigger} style={{ flexGrow: 1 }}>
              Trigger Global SOS Command
            </button>
            {emergencyLevel > 0 && (
              <button className="btn-secondary" onClick={resetEmergency}>
                Reset System State
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Generated Response Strategy */}
      <div className="glass-panel" style={{ display: 'flex', flexDirection: 'column' }}>
        <div className="panel-header">
          <h2 className="panel-title"><Sparkles size={18} /> Generated Evacuation Route</h2>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '15px', flexGrow: 1 }}>
          {emergencyLevel === 2 ? (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
              <div className="emergency-pulsing" style={{ padding: '15px', background: 'rgba(239, 68, 68, 0.08)', border: '1px solid #ef4444', borderRadius: '8px' }}>
                <div style={{ fontSize: '0.75rem', color: '#ef4444', fontWeight: 700 }}>ACTIVE EMERGENCY ALERT STATE</div>
                <div style={{ fontSize: '1rem', fontWeight: 800, color: '#fff', marginTop: '5px' }}>{activeAlert?.message}</div>
              </div>

              <div>
                <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase' }}>SAFE EGRESS PORTALS</span>
                <div style={{ display: 'flex', gap: '10px', marginTop: '6px' }}>
                  <span style={{ padding: '6px 12px', background: 'rgba(16,185,129,0.1)', border: '1px solid var(--color-success)', color: 'var(--color-success)', borderRadius: '15px', fontSize: '0.8rem', fontWeight: 600 }}>Gate B (Clear)</span>
                  <span style={{ padding: '6px 12px', background: 'rgba(16,185,129,0.1)', border: '1px solid var(--color-success)', color: 'var(--color-success)', borderRadius: '15px', fontSize: '0.8rem', fontWeight: 600 }}>Gate C (Clear)</span>
                </div>
              </div>

              <div>
                <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase' }}>ACTION POLICY INSTRUCTIONS</span>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginTop: '6px', fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                  <div>1. Concourse display screens redirected to show glowing green arrow paths leading to Gate B/C.</div>
                  <div>2. Audio announcement loop initiated in English, Spanish, and French.</div>
                  <div>3. All turnstiles opened to manual free-flow egress pattern.</div>
                  <div>4. Rapid response medical team dispatched. Expected ETA: 1m 45s.</div>
                </div>
              </div>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', flexGrow: 1, textAlign: 'center', color: 'var(--text-muted)' }}>
              <ShieldCheck size={48} className="text-[#10b981]" style={{ marginBottom: '15px', color: 'var(--color-success)' }} />
              <div style={{ fontWeight: 700, color: '#fff' }}>All Systems Clear</div>
              <p style={{ fontSize: '0.8rem', maxWidth: '300px', marginTop: '5px', lineHeight: 1.4 }}>
                No active emergencies detected. Triggering an SOS simulation will display evacuation policies and routes instantly.
              </p>
            </div>
          )}
        </div>
      </div>

    </div>
  );
}
