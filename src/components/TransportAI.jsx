import React, { useState } from 'react';
import { Train, Bus, Car, Navigation, ShieldCheck, AlertCircle, Clock } from 'lucide-react';

export default function TransportAI() {
  const [commuteBooked, setCommuteBooked] = useState(false);

  const transitSystems = [
    { name: 'Metro Express (Line 1)', status: 'On Schedule', frequency: 'Every 3 mins', load: 'Moderate', delay: '0 min' },
    { name: 'Stadium Shuttle buses', status: 'High Frequency Active', frequency: 'Continuous loops', load: 'Heavy', delay: '4 mins' },
    { name: 'VIP Rideshare Hub (Zone 4)', status: 'Active Peak Surges', frequency: 'On Demand', load: 'Very Heavy', delay: '12 mins' },
    { name: 'North & East Parking Lots', status: 'Congestion forming', frequency: 'N/A', load: 'Heavy Flow', delay: '18 mins' }
  ];

  return (
    <div className="grid-2" style={{ gridTemplateColumns: '1.5fr 1fr', gap: '20px' }}>
      
      {/* Transit Feeds */}
      <div className="glass-panel" style={{ display: 'flex', flexDirection: 'column' }}>
        <div className="panel-header">
          <h2 className="panel-title"><Train size={18} /> Outside Transit Management</h2>
          <span style={{ fontSize: '0.8rem', color: 'var(--primary)' }}>Live Updates</span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {transitSystems.map((t, idx) => (
            <div key={idx} style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              padding: '14px',
              background: 'rgba(255,255,255,0.02)',
              border: '1px solid rgba(255,255,255,0.05)',
              borderRadius: '8px',
              transition: 'border-color 0.2s'
            }}
            onMouseOver={(e) => e.currentTarget.style.borderColor = 'rgba(0, 242, 254, 0.3)'}
            onMouseOut={(e) => e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.05)'}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                {t.name.includes('Metro') ? <Train className="text-[#00f2fe]" size={20} /> : 
                 t.name.includes('Shuttle') ? <Bus className="text-[#9d4edd]" size={20} /> : 
                 <Car className="text-[#f72585]" size={20} />}
                <div>
                  <div style={{ fontSize: '0.9rem', fontWeight: 700 }}>{t.name}</div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Status: {t.status}</div>
                </div>
              </div>

              <div style={{ textAlign: 'right' }}>
                <div style={{ fontSize: '0.85rem', fontWeight: 600 }}>Load: <span style={{ color: t.load === 'Moderate' ? 'var(--color-success)' : 'var(--color-warning)' }}>{t.load}</span></div>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Delay: {t.delay}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* AI Commute Advisory */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
        
        {/* Suggestion Card */}
        <div className="glass-panel" style={{
          background: 'linear-gradient(135deg, rgba(8, 12, 28, 0.95), rgba(157, 78, 221, 0.15))',
          border: '1px solid rgba(157, 78, 221, 0.3)'
        }}>
          <div className="panel-header" style={{ marginBottom: '12px' }}>
            <h3 className="panel-title" style={{ fontSize: '1rem' }}><Clock size={16} style={{ color: 'var(--secondary)' }} /> AI Smart Suggestion</h3>
          </div>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '10px' }}>
              <div style={{ padding: '4px', borderRadius: '50%', background: 'rgba(0, 242, 254, 0.1)' }}>
                <Navigation size={18} className="text-[#00f2fe]" />
              </div>
              <div>
                <div style={{ fontSize: '0.85rem', fontWeight: 700 }}>Recommended Departure window</div>
                <div style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--primary)', marginTop: '4px' }}>Leave in 7 minutes</div>
                <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Otherwise travel time increases by 18 minutes.</span>
              </div>
            </div>

            <div style={{ padding: '12px', background: 'rgba(239, 68, 68, 0.1)', border: '1px solid rgba(239, 68, 68, 0.2)', borderRadius: '6px', fontSize: '0.8rem', color: '#ff4d4d' }}>
              <AlertCircle size={14} style={{ marginRight: '6px', verticalAlign: 'middle', display: 'inline-block' }} />
              <strong>Advisory:</strong> Gridlock alert forecasted for Route 3 South from 13:00 to 13:45. Alternate route via Boulevard Expressway is advised.
            </div>

            <button 
              className="btn-primary" 
              style={{ width: '100%', justifyContent: 'center' }}
              onClick={() => {
                setCommuteBooked(true);
                alert('Pre-match Metro shuttle seat booked! Ticket barcode sent to your Wallet.');
              }}
              disabled={commuteBooked}
            >
              <ShieldCheck size={16} /> {commuteBooked ? 'Shuttle Pass Active' : 'Book Post-Match Transit Pass'}
            </button>
          </div>
        </div>

        {/* Dynamic Route Info */}
        <div className="glass-panel" style={{ flexGrow: 1 }}>
          <h3 style={{ fontSize: '0.9rem', fontWeight: 700, marginBottom: '10px' }}>Transit Hub Walking Map</h3>
          <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', lineHeight: 1.4 }}>
            Direct corridors lead from Gates A and B directly to the West Metro station platform. Follow the illuminated blue floor path. Wheelchair elevator access is situated near Terminal Gate 2.
          </p>
          <div style={{ border: '1px solid rgba(255,255,255,0.05)', borderRadius: '8px', padding: '10px', marginTop: '12px', fontSize: '0.75rem', background: 'rgba(5,7,15,0.4)', fontFamily: 'monospace' }}>
            <div>SHUTTLE ARRIVAL FREQUENCY: 180s</div>
            <div>AVG WALKING SPEED CONCOURSE: 1.2 m/s</div>
            <div>EXPECTED TOTAL OUTFLOW DURATION: 32 mins</div>
          </div>
        </div>

      </div>

    </div>
  );
}
