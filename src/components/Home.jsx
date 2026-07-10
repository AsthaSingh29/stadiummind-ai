import React from 'react';
import { useStadium } from '../context/StadiumContext';
import { Shield, Sparkles, Navigation, Globe2, Radio, HeartHandshake, Eye, BarChart3, AlertOctagon } from 'lucide-react';

export default function Home() {
  const { visitorsCount, parkingOccupancy, averageWaitTime, solarGeneration, setActiveTab } = useStadium();

  const features = [
    { icon: <Sparkles className="text-[#00f2fe]" />, title: 'Generative AI Platform', desc: 'Central Gemini engine powering real-time decisions, announcements, and fan assistance.' },
    { icon: <Navigation className="text-[#00f2fe]" />, title: 'Smart 3D Navigation', desc: 'Custom navigation path generation based on live crowd load, gating, and accessibility options.' },
    { icon: <Shield className="text-[#00f2fe]" />, title: 'Incident Response AI', desc: 'Predictive safety management, crowd forecasting, and digital evacuation plan generation.' },
    { icon: <Globe2 className="text-[#00f2fe]" />, title: 'Multilingual Translator', desc: 'Instant 10-language voice, transcript, and announcement translations for international fans.' },
    { icon: <HeartHandshake className="text-[#00f2fe]" />, title: 'Accessibility AI', desc: 'Hearing and visually impaired assistance featuring sign-language avatar and voice command module.' },
    { icon: <Radio className="text-[#00f2fe]" />, title: 'NASA Ops Dashboard', desc: 'A unified operations command with sensor feeds, drone feeds, and scenario simulator.' }
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '30px', paddingBottom: '50px' }}>
      {/* Hero Section */}
      <div className="glass-panel" style={{
        position: 'relative',
        padding: '50px 40px',
        background: 'linear-gradient(135deg, rgba(8, 12, 28, 0.95), rgba(157, 78, 221, 0.15))',
        overflow: 'hidden'
      }}>
        {/* Animated Background Overlay */}
        <div style={{
          position: 'absolute',
          top: '-20%', right: '-10%',
          width: '400px', height: '400px',
          background: 'radial-gradient(circle, rgba(0, 242, 254, 0.15) 0%, transparent 70%)',
          borderRadius: '50%',
          filter: 'blur(40px)',
          animation: 'pulse-glow 5s infinite alternate'
        }}></div>

        <div style={{ maxWidth: '650px', zIndex: 2, position: 'relative' }}>
          <div style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px',
            background: 'rgba(0, 242, 254, 0.1)',
            border: '1px solid rgba(0, 242, 254, 0.3)',
            padding: '6px 12px',
            borderRadius: '20px',
            fontSize: '0.8rem',
            fontWeight: 700,
            textTransform: 'uppercase',
            letterSpacing: '0.05em',
            color: 'var(--primary)',
            marginBottom: '20px'
          }}>
            <Sparkles size={14} /> FIFA World Cup 2026 Smart Stadium
          </div>

          <h1 style={{
            fontSize: '3.2rem',
            fontWeight: 800,
            lineHeight: 1.1,
            marginBottom: '15px',
            background: 'linear-gradient(to right, #ffffff, #8b9bb4)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent'
          }}>
            STADIUMMIND AI
          </h1>
          <p style={{
            fontSize: '1.2rem',
            color: 'var(--text-muted)',
            marginBottom: '30px',
            lineHeight: 1.5
          }}>
            The Generative AI Operating System connecting fans, organizers, volunteers, and stadium operations in real time.
          </p>

          <div style={{ display: 'flex', gap: '15px' }}>
            <button className="btn-primary" onClick={() => setActiveTab('dashboard')}>
              <Eye size={18} /> Launch Live Twin
            </button>
            <button className="btn-secondary" onClick={() => setActiveTab('assistant')}>
              <Sparkles size={18} /> AI Fan Assistant
            </button>
          </div>
        </div>
      </div>

      {/* Real-time Telemetry Bar */}
      <div className="grid-3">
        <div className="glass-panel" style={{ display: 'flex', alignItems: 'center', gap: '20px', padding: '20px' }}>
          <div style={{ width: '48px', height: '48px', borderRadius: '10px', background: 'rgba(0, 242, 254, 0.1)', display: 'flex', alignItems: 'center', justifyCenter: 'center', justifyContent: 'center' }}>
            <Globe2 className="text-[#00f2fe]" size={24} />
          </div>
          <div>
            <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Live Crowd</div>
            <div style={{ fontSize: '1.75rem', fontWeight: 800 }}>{visitorsCount.toLocaleString()}</div>
          </div>
        </div>

        <div className="glass-panel" style={{ display: 'flex', alignItems: 'center', gap: '20px', padding: '20px' }}>
          <div style={{ width: '48px', height: '48px', borderRadius: '10px', background: 'rgba(157, 78, 221, 0.1)', display: 'flex', alignItems: 'center', justifyCenter: 'center', justifyContent: 'center' }}>
            <BarChart3 className="text-[#9d4edd]" size={24} />
          </div>
          <div>
            <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Parking Availability</div>
            <div style={{ fontSize: '1.75rem', fontWeight: 800 }}>{100 - parkingOccupancy}% Available</div>
          </div>
        </div>

        <div className="glass-panel" style={{ display: 'flex', alignItems: 'center', gap: '20px', padding: '20px' }}>
          <div style={{ width: '48px', height: '48px', borderRadius: '10px', background: 'rgba(239, 68, 68, 0.1)', display: 'flex', alignItems: 'center', justifyCenter: 'center', justifyContent: 'center' }}>
            <AlertOctagon className="text-red-500" style={{ color: '#ef4444' }} size={24} />
          </div>
          <div>
            <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Average Gate Wait Time</div>
            <div style={{ fontSize: '1.75rem', fontWeight: 800 }}>{averageWaitTime} minutes</div>
          </div>
        </div>
      </div>

      {/* Feature Grid */}
      <div>
        <h2 style={{ fontSize: '1.5rem', fontWeight: 700, marginBottom: '20px' }}>Core OS Capabilities</h2>
        <div className="grid-3">
          {features.map((f, i) => (
            <div key={i} className="glass-panel" style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '12px',
              transition: 'transform 0.2s',
              cursor: 'pointer'
            }} onClick={() => {
              if (f.title.includes('Navigation')) setActiveTab('navigation');
              else if (f.title.includes('Translator')) setActiveTab('multilingual');
              else if (f.title.includes('Dashboard')) setActiveTab('dashboard');
              else if (f.title.includes('Accessibility')) setActiveTab('accessibility');
              else if (f.title.includes('Platform')) setActiveTab('assistant');
              else if (f.title.includes('Incident')) setActiveTab('operations');
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                {f.icon}
                <h3 style={{ fontSize: '1rem', fontWeight: 600 }}>{f.title}</h3>
              </div>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', lineHeight: 1.4 }}>{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
