import React, { useState } from 'react';
import { useStadium } from '../context/StadiumContext';
import { Users, ClipboardList, CheckCircle2, ShieldAlert, AlertCircle } from 'lucide-react';

export default function VolunteerAI() {
  const { volunteerTasks, setVolunteerTasks, addLog, triggerSOS } = useStadium();
  const [sosDescription, setSosDescription] = useState('Minor medical slip in row 10');
  const [sosZone, setSosZone] = useState('Section B');

  const handleTaskStatus = (id, nextStatus) => {
    setVolunteerTasks(prev => prev.map(t => {
      if (t.id === id) {
        addLog(`Volunteer task "${t.task}" updated to ${nextStatus}`, 'info');
        return { ...t, status: nextStatus };
      }
      return t;
    }));
  };

  const handleTriggerSOS = () => {
    triggerSOS(`${sosDescription} at ${sosZone}`);
    setSosDescription('');
    alert('SOS alert broadcasted to command center. Medical/Security dispatched.');
  };

  return (
    <div className="grid-2" style={{ gap: '20px' }}>
      
      {/* Volunteer Task Dashboard */}
      <div className="glass-panel" style={{ display: 'flex', flexDirection: 'column' }}>
        <div className="panel-header">
          <h2 className="panel-title"><ClipboardList size={18} /> Volunteer Duty Assignments</h2>
          <span style={{ fontSize: '0.8rem', color: 'var(--primary)' }}>Zone: North Concourse</span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '15px', flexGrow: 1 }}>
          {volunteerTasks.map((t) => (
            <div key={t.id} style={{
              padding: '15px',
              background: 'rgba(255,255,255,0.02)',
              border: '1px solid rgba(255,255,255,0.05)',
              borderRadius: '8px',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center'
            }}>
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <span style={{
                    fontSize: '0.7rem',
                    background: t.status === 'Completed' ? 'rgba(16,185,129,0.1)' : 'rgba(245,158,11,0.1)',
                    color: t.status === 'Completed' ? 'var(--color-success)' : 'var(--color-warning)',
                    padding: '2px 6px',
                    borderRadius: '4px',
                    fontWeight: 700
                  }}>{t.status}</span>
                  <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Zone: {t.zone}</span>
                </div>
                <h4 style={{ fontSize: '0.9rem', color: '#fff', marginTop: '6px', fontWeight: 600 }}>{t.task}</h4>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '4px' }}>Assigned Volunteers: {t.volunteers}</div>
              </div>

              <div style={{ display: 'flex', gap: '8px' }}>
                {t.status === 'Pending' && (
                  <button className="btn-secondary" style={{ padding: '6px 10px', fontSize: '0.75rem' }} onClick={() => handleTaskStatus(t.id, 'In Progress')}>
                    Accept
                  </button>
                )}
                {t.status === 'In Progress' && (
                  <button className="btn-primary" style={{ padding: '6px 10px', fontSize: '0.75rem' }} onClick={() => handleTaskStatus(t.id, 'Completed')}>
                    <CheckCircle2 size={12} style={{ marginRight: '4px' }} /> Complete
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Volunteer SOS / Reporting Interface */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
        
        <div className="glass-panel" style={{ background: 'linear-gradient(135deg, rgba(8,12,28,0.95), rgba(239,68,68,0.05))', borderColor: 'rgba(239,68,68,0.2)' }}>
          <div className="panel-header" style={{ marginBottom: '10px' }}>
            <h3 className="panel-title" style={{ fontSize: '1rem', color: '#ef4444' }}><ShieldAlert size={18} /> Volunteer SOS Trigger</h3>
          </div>
          <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: '15px' }}>
            Direct emergency reporting tool for field volunteers. Use this to instantly dispatch resources to a location.
          </p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <div>
              <label style={{ fontSize: '0.75rem', color: 'var(--text-muted)', display: 'block', marginBottom: '5px' }}>INCIDENT DETAILS</label>
              <input 
                type="text" 
                className="chat-input" 
                placeholder="e.g. Broken elevator, fan fainting..." 
                value={sosDescription}
                onChange={(e) => setSosDescription(e.target.value)}
              />
            </div>

            <div>
              <label style={{ fontSize: '0.75rem', color: 'var(--text-muted)', display: 'block', marginBottom: '5px' }}>STADIUM LOCATION</label>
              <select 
                value={sosZone} 
                onChange={(e) => setSosZone(e.target.value)}
                className="chat-input"
                style={{ padding: '8px 12px', background: 'rgba(8,12,28,0.8)' }}
              >
                <option value="Section B">Section B (Tier 1)</option>
                <option value="Gate D">Gate D Exit Corridor</option>
                <option value="Food Court East">Concourse Food Court</option>
                <option value="North Plaza">North Parking Gate</option>
              </select>
            </div>

            <button className="sos-trigger-btn" onClick={handleTriggerSOS} disabled={!sosDescription.trim()}>
              <ShieldAlert size={16} /> Send Emergency Dispatch
            </button>
          </div>
        </div>

        {/* Info Box */}
        <div className="glass-panel" style={{ flexGrow: 1 }}>
          <h3 style={{ fontSize: '0.9rem', fontWeight: 700, marginBottom: '10px' }} className="panel-title">
            <Users size={16} /> Volunteer Directives
          </h3>
          <ul style={{ fontSize: '0.8rem', color: 'var(--text-muted)', display: 'flex', flexDirection: 'column', gap: '8px', paddingLeft: '15px' }}>
            <li>Stay stationed in your designated sector.</li>
            <li>Use the Multi-language voice speaker to direct foreign language visitors.</li>
            <li>Always assist wheelchair users first in queue corridors.</li>
            <li>Submit regular status reports to keep the NASA Operations Center updated.</li>
          </ul>
        </div>

      </div>

    </div>
  );
}
