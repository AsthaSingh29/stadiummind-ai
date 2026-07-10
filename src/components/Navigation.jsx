import React, { useState } from 'react';
import { Compass, Navigation as NavIcon, Accessibility, AlertTriangle, Route } from 'lucide-react';

export default function Navigation() {
  const [startPoint, setStartPoint] = useState('Gate A');
  const [endPoint, setEndPoint] = useState('Section B');
  const [avoidCrowd, setAvoidCrowd] = useState(false);
  const [wheelchairMode, setWheelchairMode] = useState(false);

  // Dynamic route data generator
  const getRouteDetails = () => {
    if (wheelchairMode) {
      return {
        distance: '180m',
        time: '6 mins',
        crowd: 'Low (Redirected via ramp)',
        pathIndex: 2,
        steps: [
          'Enter via Gate C (ADA priority gate).',
          'Use Ramp Alpha to ascend to Outer Concourse Level.',
          'Take Elevator 2 near Section 104 to level 2.',
          'Follow the flat floor tiles to Section D Wheelchair row.'
        ]
      };
    }

    if (avoidCrowd) {
      return {
        distance: '150m',
        time: '5 mins',
        crowd: '15% (Congestion avoided)',
        pathIndex: 1,
        steps: [
          'Enter via Gate B instead of overloaded Gate A.',
          'Follow East ring corridor to avoid Food Court queues.',
          'Ascend Staircase 6 (clear traffic).',
          'Arrive at Section B Row 18.'
        ]
      };
    }

    // Default route
    return {
      distance: '120m',
      time: '3 mins',
      crowd: '85% (Heavy congestion at Concourse A)',
      pathIndex: 0,
      steps: [
        'Enter via Gate A (North gate).',
        'Walk through Main Concourse A (highly busy).',
        'Ascend Staircase 4 directly to Tier 1.',
        'Arrive at Section B Row 18.'
      ]
    };
  };

  const route = getRouteDetails();

  // SVG Paths representing different routes
  const routesSVG = [
    // Default Route path (Gate A to Section B through Concourse)
    "M 250,55 C 250,110 320,110 350,180",
    // Avoid Crowd Route path (Gate B to Section B via East Ring)
    "M 410,200 C 380,200 380,180 350,180",
    // Wheelchair path (Gate C to Section D via Ramp)
    "M 250,345 C 250,280 180,280 150,200"
  ];

  return (
    <div className="grid-2" style={{ gridTemplateColumns: '2fr 1fr', gap: '20px' }}>
      
      {/* Interactive Path Map Card */}
      <div className="glass-panel" style={{ display: 'flex', flexDirection: 'column' }}>
        <div className="panel-header">
          <h2 className="panel-title"><Compass size={18} /> Smart AI Route Pathfinding</h2>
          <span style={{ fontSize: '0.8rem', color: 'var(--primary)' }}>Indoor GPS Active</span>
        </div>

        <div style={{ display: 'flex', gap: '15px', marginBottom: '20px' }}>
          <div>
            <label style={{ fontSize: '0.75rem', color: 'var(--text-muted)', display: 'block', marginBottom: '5px' }}>START POINT</label>
            <select 
              value={startPoint} 
              onChange={(e) => setStartPoint(e.target.value)}
              className="chat-input"
              style={{ padding: '8px 12px', background: 'rgba(8,12,28,0.8)', fontSize: '0.85rem' }}
            >
              <option value="Gate A">Gate A (North)</option>
              <option value="Gate B">Gate B (East)</option>
              <option value="Gate C">Gate C (South)</option>
              <option value="Gate D">Gate D (West)</option>
            </select>
          </div>

          <div>
            <label style={{ fontSize: '0.75rem', color: 'var(--text-muted)', display: 'block', marginBottom: '5px' }}>DESTINATION</label>
            <select 
              value={endPoint} 
              onChange={(e) => setEndPoint(e.target.value)}
              className="chat-input"
              style={{ padding: '8px 12px', background: 'rgba(8,12,28,0.8)', fontSize: '0.85rem' }}
            >
              <option value="Section B">Seat Section B (Row 18)</option>
              <option value="Section D">Seat Section D (ADA Row)</option>
              <option value="Concessions">Concession Court East</option>
              <option value="Medical">Medical Bay Alpha</option>
            </select>
          </div>

          <div style={{ display: 'flex', alignItems: 'flex-end', gap: '10px' }}>
            <button 
              className={`btn-secondary ${avoidCrowd ? 'active' : ''}`}
              style={{ padding: '10px 14px', fontSize: '0.8rem', borderColor: avoidCrowd ? 'var(--primary)' : 'rgba(255,255,255,0.1)' }}
              onClick={() => {
                setAvoidCrowd(!avoidCrowd);
                if (wheelchairMode) setWheelchairMode(false);
              }}
            >
              <AlertTriangle size={14} style={{ color: avoidCrowd ? 'var(--primary)' : 'inherit', marginRight: '4px' }} />
              Avoid Crowd
            </button>

            <button 
              className={`btn-secondary ${wheelchairMode ? 'active' : ''}`}
              style={{ padding: '10px 14px', fontSize: '0.8rem', borderColor: wheelchairMode ? 'var(--primary)' : 'rgba(255,255,255,0.1)' }}
              onClick={() => {
                setWheelchairMode(!wheelchairMode);
                if (avoidCrowd) setAvoidCrowd(false);
              }}
            >
              <Accessibility size={14} style={{ color: wheelchairMode ? 'var(--primary)' : 'inherit', marginRight: '4px' }} />
              Wheelchair Route
            </button>
          </div>
        </div>

        {/* Pathfinding Visual SVG */}
        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', background: 'rgba(5,7,15,0.4)', borderRadius: '8px', padding: '15px' }}>
          <svg viewBox="0 0 500 400" className="stadium-svg">
            <ellipse cx="250" cy="200" rx="170" ry="120" fill="none" stroke="rgba(255,255,255,0.03)" strokeWidth="6" />
            <ellipse cx="250" cy="200" rx="140" ry="95" fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="12" />
            
            {/* Field */}
            <rect x="190" y="150" width="120" height="100" rx="2" fill="#0d2b13" stroke="rgba(16,185,129,0.3)" strokeWidth="1.5" />

            {/* Stadium Nodes */}
            {/* Gate A */}
            <circle cx="250" cy="55" r="8" fill="#10b981" />
            <text x="245" y="40" fill="var(--text-muted)" fontSize="9">Gate A</text>

            {/* Gate B */}
            <circle cx="410" cy="200" r="8" fill="#10b981" />
            <text x="420" y="204" fill="var(--text-muted)" fontSize="9">Gate B</text>

            {/* Gate C */}
            <circle cx="250" cy="345" r="8" fill="#10b981" />
            <text x="245" y="365" fill="var(--text-muted)" fontSize="9">Gate C</text>

            {/* Section B Target */}
            <circle cx="350" cy="180" r="10" fill="var(--secondary)" />
            <text x="342" y="165" fill="#fff" fontSize="10" fontWeight="bold">Sec B</text>

            {/* Section D Target */}
            <circle cx="150" cy="200" r="10" fill="var(--secondary)" />
            <text x="142" y="185" fill="#fff" fontSize="10" fontWeight="bold">Sec D</text>

            {/* Draw Path */}
            <path 
              d={routesSVG[route.pathIndex]} 
              fill="none" 
              stroke="var(--primary)" 
              strokeWidth="4" 
              strokeLinecap="round" 
              className="route-path"
            />
          </svg>
        </div>
      </div>

      {/* Path Instructions Details Panel */}
      <div className="glass-panel" style={{ display: 'flex', flexDirection: 'column' }}>
        <div className="panel-header">
          <h2 className="panel-title"><Route size={18} /> Directions</h2>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '15px', flexGrow: 1 }}>
          <div className="grid-2" style={{ gap: '10px' }}>
            <div style={{ padding: '10px', background: 'rgba(255,255,255,0.02)', borderRadius: '6px' }}>
              <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>DISTANCE</span>
              <div style={{ fontSize: '1.2rem', fontWeight: 800, color: 'var(--primary)' }}>{route.distance}</div>
            </div>
            <div style={{ padding: '10px', background: 'rgba(255,255,255,0.02)', borderRadius: '6px' }}>
              <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>WALK TIME</span>
              <div style={{ fontSize: '1.2rem', fontWeight: 800, color: 'var(--primary)' }}>{route.time}</div>
            </div>
          </div>

          <div style={{ padding: '10px', background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.05)', borderRadius: '6px' }}>
            <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>CROWD LOAD ON ROUTE</span>
            <div style={{ fontSize: '0.9rem', fontWeight: 700, color: wheelchairMode ? 'var(--color-success)' : avoidCrowd ? 'var(--color-success)' : 'var(--color-warning)', marginTop: '4px' }}>
              {route.crowd}
            </div>
          </div>

          <div>
            <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase', display: 'block', marginBottom: '8px' }}>Turn-by-Turn Navigation</span>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {route.steps.map((step, idx) => (
                <div key={idx} style={{ display: 'flex', gap: '10px', fontSize: '0.85rem' }}>
                  <span style={{ color: 'var(--primary)', fontWeight: 700 }}>{idx + 1}.</span>
                  <span style={{ color: 'var(--text-main)', lineHeight: 1.4 }}>{step}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

    </div>
  );
}
