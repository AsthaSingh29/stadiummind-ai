import React, { useState } from 'react';
import { useStadium } from '../context/StadiumContext';
import { Info, Shield, Users, Compass, Clock, Zap, Sun, AlertTriangle } from 'lucide-react';

export default function Dashboard() {
  const { visitorsCount, parkingOccupancy, averageWaitTime, solarGeneration, gates, systemLogs } = useStadium();
  const [selectedZone, setSelectedZone] = useState({
    name: 'Main Concourse',
    crowd: 55,
    status: 'Optimal',
    description: 'Central circular fan zone linking sections 101-140. Crowds flow steadily.'
  });

  const handleZoneClick = (name, crowd, status, desc) => {
    setSelectedZone({ name, crowd, status, description: desc });
  };

  // Helper color for crowd density
  const getCrowdColor = (percentage) => {
    if (percentage > 85) return '#ef4444'; // Red
    if (percentage > 60) return '#f59e0b'; // Orange
    return '#10b981'; // Green
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      
      {/* Top Stats Row */}
      <div className="grid-3">
        <div className="glass-panel" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: '5px' }}>Live Attendance</div>
            <div style={{ fontSize: '1.8rem', fontWeight: 800 }}>{visitorsCount.toLocaleString()}</div>
            <div style={{ fontSize: '0.75rem', color: 'var(--primary)', marginTop: '4px' }}>▲ 2.4% vs last hour</div>
          </div>
          <Users size={32} className="text-[#00f2fe]" style={{ opacity: 0.8 }} />
        </div>

        <div className="glass-panel" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: '5px' }}>Parking Capacity</div>
            <div style={{ fontSize: '1.8rem', fontWeight: 800 }}>{parkingOccupancy}%</div>
            <div style={{ fontSize: '0.75rem', color: '#10b981', marginTop: '4px' }}>{Math.floor(10000 * (1 - parkingOccupancy / 100))} slots free</div>
          </div>
          <Compass size={32} className="text-[#00f2fe]" style={{ opacity: 0.8 }} />
        </div>

        <div className="glass-panel" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: '5px' }}>Solar Grid Feed</div>
            <div style={{ fontSize: '1.8rem', fontWeight: 800 }}>{solarGeneration} kW</div>
            <div style={{ fontSize: '0.75rem', color: 'var(--secondary)', marginTop: '4px' }}>Supplying 28% stadium power</div>
          </div>
          <Zap size={32} className="text-[#9d4edd]" style={{ opacity: 0.8 }} />
        </div>
      </div>

      {/* Main Grid: Digital Twin + Details Panel */}
      <div className="grid-3" style={{ gridTemplateColumns: '2fr 1fr' }}>
        
        {/* Stadium Layout SVG Map */}
        <div className="glass-panel" style={{ display: 'flex', flexDirection: 'column' }}>
          <div className="panel-header">
            <h2 className="panel-title">
              <Compass size={18} /> Live Digital Twin Stadium
            </h2>
            <span style={{ fontSize: '0.75rem', color: 'var(--primary)', border: '1px solid var(--border-color)', padding: '2px 8px', borderRadius: '10px' }}>Real-time Feed</span>
          </div>

          <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', padding: '20px 0' }}>
            <svg viewBox="0 0 500 400" className="stadium-svg">
              {/* Definitions for Glows */}
              <defs>
                <radialGradient id="field-grad" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#0d3014" />
                  <stop offset="100%" stopColor="#071b0b" />
                </radialGradient>
              </defs>

              {/* Grid Background */}
              <rect width="500" height="400" fill="none" />

              {/* Parking Lot Zone */}
              <rect x="20" y="20" width="100" height="80" rx="6" 
                fill="rgba(0, 242, 254, 0.05)" stroke="rgba(0, 242, 254, 0.2)" strokeWidth="1.5"
                style={{ cursor: 'pointer' }}
                onClick={() => handleZoneClick('North Parking', parkingOccupancy, parkingOccupancy > 80 ? 'Heavy Load' : 'Stable', 'North general admission lot. Access via Highway 12. Smart EV charger array is situated on the East edge.')}
              />
              <text x="35" y="65" fill="var(--text-muted)" fontSize="10" fontFamily="var(--font-heading)" fontWeight="600">PARKING LOT</text>
              <text x="35" y="80" fill="var(--primary)" fontSize="11" fontWeight="700">{parkingOccupancy}% FULL</text>

              {/* Concourse Boundary */}
              <ellipse cx="250" cy="200" rx="190" ry="140" fill="none" stroke="rgba(255, 255, 255, 0.05)" strokeWidth="8" />

              {/* Outer Seats Ring */}
              <ellipse cx="250" cy="200" rx="160" ry="110" fill="none" stroke="rgba(0, 242, 254, 0.15)" strokeWidth="20" />
              
              {/* Inner Seats Ring */}
              <ellipse cx="250" cy="200" rx="120" ry="85" fill="none" stroke="rgba(157, 78, 221, 0.15)" strokeWidth="16" />

              {/* Football Pitch (Center Field) */}
              <rect x="180" y="140" width="140" height="120" rx="4" fill="url(#field-grad)" stroke="#10b981" strokeWidth="2" />
              <line x1="250" y1="140" x2="250" y2="260" stroke="#10b981" strokeWidth="1.5" />
              <circle cx="250" cy="200" r="20" fill="none" stroke="#10b981" strokeWidth="1.5" />

              {/* Clickable Gate A (North) */}
              <circle cx="250" cy="45" r="16" fill={getCrowdColor(gates[0].crowd)} fillOpacity="0.85" stroke="#fff" strokeWidth="1.5" className="gate-node"
                onClick={() => handleZoneClick('Gate A (North Entrance)', gates[0].crowd, gates[0].crowd > 75 ? 'Congested' : 'Clear', `High capacity entry. Current queue density is at ${gates[0].crowd}%. Operations recommends opening Gate B auxiliary turnstiles.`)}
              />
              <text x="245" y="49" fill="#000" fontSize="10" fontWeight="800">A</text>

              {/* Clickable Gate B (East) */}
              <circle cx="420" cy="200" r="16" fill={getCrowdColor(gates[1].crowd)} fillOpacity="0.85" stroke="#fff" strokeWidth="1.5" className="gate-node"
                onClick={() => handleZoneClick('Gate B (East Entrance)', gates[1].crowd, 'Optimal', `Steady arrival route. Density is at ${gates[1].crowd}%. Wait time is approximately 5 minutes.`)}
              />
              <text x="415" y="204" fill="#000" fontSize="10" fontWeight="800">B</text>

              {/* Clickable Gate C (South) */}
              <circle cx="250" cy="355" r="16" fill={getCrowdColor(gates[2].crowd)} fillOpacity="0.85" stroke="#fff" strokeWidth="1.5" className="gate-node"
                onClick={() => handleZoneClick('Gate C (South Entrance)', gates[2].crowd, 'Low Flow', `Very low wait time. Density is at ${gates[2].crowd}%. Recommended route for quick entry.`)}
              />
              <text x="245" y="359" fill="#000" fontSize="10" fontWeight="800">C</text>

              {/* Clickable Gate D (West - Closed) */}
              <circle cx="80" cy="200" r="16" fill="#ef4444" fillOpacity="0.85" stroke="#fff" strokeWidth="1.5" className="gate-node"
                onClick={() => handleZoneClick('Gate D (West Entrance - CLOSED)', gates[3].crowd, 'Closed / Blocked', `Closed due to pedestrian traffic congestion nearby. Fans redirected to Gate C.`)}
              />
              <text x="76" y="204" fill="#fff" fontSize="10" fontWeight="800">D</text>

              {/* Concession / Food Court (Top Right) */}
              <rect x="360" y="50" width="70" height="40" rx="4" fill="rgba(157, 78, 221, 0.15)" stroke="var(--secondary)" strokeWidth="1.5" style={{ cursor: 'pointer' }}
                onClick={() => handleZoneClick('Concourse Food Court', 95, 'High Demand', 'Main dining area serving beverages and snacks. Heavy queues observed. AI suggests volunteer deployment.')}
              />
              <text x="370" y="74" fill="var(--text-main)" fontSize="9" fontWeight="700">Concession</text>

              {/* Medical Bay (Bottom Left) */}
              <rect x="70" y="310" width="60" height="40" rx="4" fill="rgba(239, 68, 68, 0.15)" stroke="#ef4444" strokeWidth="1.5" style={{ cursor: 'pointer' }}
                onClick={() => handleZoneClick('Medical Bay Alpha', 10, 'Ready', 'Equipped for primary medical services, heat exhaustion relief, and minor trauma care. 2 staff active.')}
              />
              <text x="82" y="334" fill="#ef4444" fontSize="9" fontWeight="700">First Aid</text>
            </svg>
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', color: 'var(--text-muted)', borderTop: '1px solid rgba(255, 255, 255, 0.05)', paddingTop: '10px' }}>
            <span>Click nodes/zones on the digital twin to inspect operational parameters.</span>
            <div style={{ display: 'flex', gap: '10px' }}>
              <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}><span style={{ display: 'inline-block', width: '8px', height: '8px', borderRadius: '50%', background: '#10b981' }}></span> Clear</span>
              <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}><span style={{ display: 'inline-block', width: '8px', height: '8px', borderRadius: '50%', background: '#f59e0b' }}></span> Moderate</span>
              <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}><span style={{ display: 'inline-block', width: '8px', height: '8px', borderRadius: '50%', background: '#ef4444' }}></span> Heavy</span>
            </div>
          </div>
        </div>

        {/* Selected Zone Detail Panel */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          
          <div className="glass-panel" style={{ flexGrow: 1 }}>
            <div className="panel-header">
              <h2 className="panel-title"><Info size={18} /> Zone Inspector</h2>
            </div>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
              <div>
                <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Selected Area</span>
                <h3 style={{ fontSize: '1.2rem', color: '#fff', fontWeight: 700, marginTop: '2px' }}>{selectedZone.name}</h3>
              </div>

              <div>
                <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Load Density</span>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginTop: '4px' }}>
                  <div style={{ flexGrow: 1, height: '8px', background: 'rgba(255,255,255,0.05)', borderRadius: '4px', overflow: 'hidden' }}>
                    <div style={{ width: `${selectedZone.crowd}%`, height: '100%', background: getCrowdColor(selectedZone.crowd) }}></div>
                  </div>
                  <span style={{ fontSize: '0.9rem', fontWeight: 700, color: getCrowdColor(selectedZone.crowd) }}>{selectedZone.crowd}%</span>
                </div>
              </div>

              <div style={{ padding: '10px', background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.05)', borderRadius: '6px' }}>
                <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Operational Status</span>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.9rem', fontWeight: 600, color: getCrowdColor(selectedZone.crowd), marginTop: '4px' }}>
                  <Shield size={14} /> {selectedZone.status}
                </div>
              </div>

              <div>
                <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Telemetry Insight</span>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', lineHeight: 1.4, marginTop: '4px' }}>
                  {selectedZone.description}
                </p>
              </div>
            </div>
          </div>

          {/* Live Telemetry Log Feed */}
          <div className="glass-panel" style={{ height: '230px', display: 'flex', flexDirection: 'column' }}>
            <div className="panel-header" style={{ marginBottom: '10px', paddingBottom: '6px' }}>
              <h2 className="panel-title" style={{ fontSize: '0.95rem' }}><Clock size={16} /> Telemetry Logs</h2>
            </div>
            <div style={{ flexGrow: 1, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {systemLogs.slice(0, 5).map((log) => (
                <div key={log.id} style={{ display: 'flex', gap: '8px', fontSize: '0.75rem', borderBottom: '1px solid rgba(255,255,255,0.02)', paddingBottom: '4px' }}>
                  <span style={{ color: 'var(--primary)', fontFamily: 'monospace' }}>[{log.time}]</span>
                  <span style={{
                    color: log.type === 'warning' ? 'var(--color-warning)' : log.type === 'error' ? 'var(--color-error)' : 'var(--text-muted)'
                  }}>{log.message}</span>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}
