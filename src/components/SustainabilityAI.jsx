import React from 'react';
import { Leaf, Sun, Droplet, Trash2, BatteryCharging, Sparkles } from 'lucide-react';

export default function SustainabilityAI() {
  const recommendations = [
    { title: 'HVAC Venting', desc: 'Activate natural ventilation louvers in South Tier concourse. Reduces chiller power draw by 12% (approx. 45 kW saved).', savings: '45 kW' },
    { title: 'Generative Lighting', desc: 'Dim secondary concourse walkways by 15% during match playtime. Restores to full brightness during half-time egress.', savings: '22 kW' },
    { title: 'Generator Offset', desc: 'Shift backup power grid load to stored solar battery arrays during peak demand surges.', savings: '80 kW' }
  ];

  return (
    <div className="grid-2" style={{ gap: '20px' }}>
      
      {/* Sustainability Telemetry Gauges */}
      <div className="glass-panel" style={{ display: 'flex', flexDirection: 'column' }}>
        <div className="panel-header">
          <h2 className="panel-title"><Leaf size={18} /> Sustainability Metrics</h2>
          <span style={{ fontSize: '0.8rem', color: 'var(--color-success)', fontWeight: 700 }}>Eco-Grid Online</span>
        </div>

        <div className="grid-2" style={{ gap: '15px', flexGrow: 1 }}>
          
          <div style={{ padding: '15px', background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.05)', borderRadius: '8px', textAlign: 'center' }}>
            <Sun className="text-[#f59e0b]" style={{ margin: '0 auto 10px', color: '#f59e0b' }} size={24} />
            <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Solar Contribution</div>
            <div style={{ fontSize: '1.5rem', fontWeight: 800, marginTop: '5px' }}>340 kW</div>
            <span style={{ fontSize: '0.7rem', color: 'var(--color-success)' }}>28% of total power</span>
          </div>

          <div style={{ padding: '15px', background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.05)', borderRadius: '8px', textAlign: 'center' }}>
            <Droplet className="text-[#3b82f6]" style={{ margin: '0 auto 10px', color: '#3b82f6' }} size={24} />
            <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Water Recycled</div>
            <div style={{ fontSize: '1.5rem', fontWeight: 800, marginTop: '5px' }}>88%</div>
            <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>Irrigation & sanitation</span>
          </div>

          <div style={{ padding: '15px', background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.05)', borderRadius: '8px', textAlign: 'center' }}>
            <Trash2 className="text-[#10b981]" style={{ margin: '0 auto 10px', color: '#10b981' }} size={24} />
            <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Zero-Waste Index</div>
            <div style={{ fontSize: '1.5rem', fontWeight: 800, marginTop: '5px' }}>92.4%</div>
            <span style={{ fontSize: '0.7rem', color: 'var(--color-success)' }}>Composted / Recycled</span>
          </div>

          <div style={{ padding: '15px', background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.05)', borderRadius: '8px', textAlign: 'center' }}>
            <BatteryCharging className="text-[#00f2fe]" style={{ margin: '0 auto 10px', color: '#00f2fe' }} size={24} />
            <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>EV Chargers Active</div>
            <div style={{ fontSize: '1.5rem', fontWeight: 800, marginTop: '5px' }}>42 / 50</div>
            <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>Average charge: 18kW/h</span>
          </div>

        </div>
      </div>

      {/* AI Sustainability Recommender */}
      <div className="glass-panel" style={{ display: 'flex', flexDirection: 'column' }}>
        <div className="panel-header">
          <h2 className="panel-title"><Sparkles size={18} /> Sustainability Advisory</h2>
          <span style={{ fontSize: '0.8rem', color: 'var(--secondary)' }}>Gemini Carbon Optimizer</span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', flexGrow: 1 }}>
          <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
            Gemini reviews environmental telemetry, weather indexes, and power grid status to propose carbon-reduction instructions.
          </p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {recommendations.map((r, idx) => (
              <div key={idx} style={{
                padding: '10px 14px',
                background: 'rgba(255,255,255,0.01)',
                border: '1px solid rgba(255,255,255,0.05)',
                borderRadius: '6px'
              }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
                  <span style={{ fontSize: '0.8rem', fontWeight: 700, color: '#fff' }}>{r.title}</span>
                  <span style={{ fontSize: '0.75rem', color: 'var(--color-success)', fontWeight: 600 }}>Est. Savings: {r.savings}</span>
                </div>
                <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', lineHeight: 1.3 }}>{r.desc}</p>
              </div>
            ))}
          </div>

          <div style={{
            marginTop: 'auto',
            padding: '12px',
            background: 'rgba(16, 185, 129, 0.08)',
            border: '1px solid rgba(16, 185, 129, 0.2)',
            borderRadius: '6px',
            textAlign: 'center'
          }}>
            <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>TODAY'S TOTAL OFFSET savings</span>
            <div style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--color-success)', marginTop: '2px' }}>4,250 kg CO₂ Equivalent</div>
            <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>Equal to planting 212 mature trees.</span>
          </div>
        </div>
      </div>

    </div>
  );
}
