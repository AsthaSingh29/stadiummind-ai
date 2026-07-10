import React, { useState } from 'react';
import { useStadium } from '../context/StadiumContext';
import { Radio, ShieldAlert, Cpu, Eye, CheckCircle2, Play, Brain, Server } from 'lucide-react';

export default function OperationsCenter() {
  const { gates, setGates, addLog, systemLogs, activeAlert, setActiveAlert } = useStadium();
  const [simulationPrompt, setSimulationPrompt] = useState('What if Gate B is blocked?');
  const [simResults, setSimResults] = useState(null);
  const [isSimulating, setIsSimulating] = useState(false);

  // Predefined scenarios for quick simulator run
  const scenarios = [
    { title: 'Gate B blockage', prompt: 'What if Gate B is blocked?' },
    { title: '90% Rain Forecast', prompt: 'What happens if heavy rain starts during exit flows?' },
    { title: 'Metro Delay 15m', prompt: 'What if Metro Line 1 experiences a 15-minute delay?' }
  ];

  // System parameters grid
  const systemMetrics = [
    { name: 'Security Grid', val: 'Secure', color: 'var(--color-success)' },
    { name: 'Main Power Grid', val: '72% Load', color: 'var(--color-success)' },
    { name: 'Water Distribution', val: '88% Capacity', color: 'var(--color-success)' },
    { name: 'Cleaning Robots', val: '12 Active', color: 'var(--color-success)' },
    { name: 'Medical Teams', val: 'Ready / Standby', color: 'var(--color-success)' },
    { name: 'WiFi Network Latency', val: '14ms', color: 'var(--color-success)' }
  ];

  // AI Suggestion state
  const [aiSuggestion, setAiSuggestion] = useState({
    title: 'Crowd Redirect Plan',
    desc: 'Heavy crowd load (80%) detected at Gate A. Gate D is currently closed. We suggest opening Gate D and deploying 8 volunteers to redirect incoming flows.',
    executed: false
  });

  const executeAiPlan = () => {
    // Open Gate D and update staff
    setGates(prev => prev.map(g => {
      if (g.id === 'D') {
        return { ...g, status: 'Open', crowd: 45, staff: 8, waitTime: 10 };
      }
      if (g.id === 'A') {
        return { ...g, crowd: 50, waitTime: 6 }; // Gate A load reduced
      }
      return g;
    }));
    
    setAiSuggestion(prev => ({ ...prev, executed: true }));
    addLog('AI Congestion Mitigation Plan Executed: Gate D opened. Traffic redirected.', 'info');
    alert('Plan Executed! Telemetry updated: Gate D is now OPEN, Gate A crowd load reduced to 50%.');
  };

  const handleRunSimulation = (promptText) => {
    const prompt = promptText || simulationPrompt;
    setIsSimulating(true);
    setSimResults(null);

    setTimeout(() => {
      let result = {};
      if (prompt.toLowerCase().includes('gate b')) {
        result = {
          impact: 'Critical congestion at Gate A (+35% load). Average wait times across remaining gates will spike to 18 minutes. Concourse routes around Gate B will become choke points.',
          mitigation: [
            'Reroute arriving pedestrian corridor signs at Plaza level to Gate C.',
            'Deploy 10 volunteer pathfinders to Gate B perimeter boundary.',
            'Trigger localized multilingual smartphone push alerts to fans in Sector B advising exit via Gate C.'
          ]
        };
      } else if (prompt.toLowerCase().includes('rain')) {
        result = {
          impact: 'Fans will rush exit gates concurrently instead of staggered outflow. Slip hazards on rampways. High demand on indoor food courts.',
          mitigation: [
            'Deploy natural ventilation systems to dry concourse walkways.',
            'Prepare rain gear and emergency foil blankets near security checkpoints.',
            'Activate voice announcement translating safety instructions on stairs: "Walk, do not run."'
          ]
        };
      } else {
        result = {
          impact: 'Transit Plaza queues will extend by 240 meters. Fans will bottleneck at metro turnstiles. Frustration levels may spike, increasing security risks.',
          mitigation: [
            'Activate backup Shuttle Bus loop (Line B) to transport fans to secondary rail transit station.',
            'Translate delay announcements across stadium boards in English, Spanish, French, and Hindi.',
            'Inform local taxi networks to route extra vehicles to Zone 4 Rideshare Hub.'
          ]
        };
      }
      setSimResults(result);
      setIsSimulating(false);
      addLog(`AI Scenario simulation run: "${prompt.substring(0, 30)}..."`, 'info');
    }, 1500);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      
      {/* Metrics Bar */}
      <div className="grid-3" style={{ gridTemplateColumns: 'repeat(6, 1fr)' }}>
        {systemMetrics.map((m, idx) => (
          <div key={idx} className="glass-panel" style={{ padding: '12px', textAlign: 'center' }}>
            <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', marginBottom: '4px' }}>{m.name}</div>
            <div style={{ fontSize: '0.9rem', fontWeight: 700, color: m.color }}>{m.val}</div>
          </div>
        ))}
      </div>

      {/* Main Panel grid: Drone Feed & Scenario Simulator */}
      <div className="grid-2" style={{ gridTemplateColumns: '1.2fr 1.8fr', gap: '20px' }}>
        
        {/* CCTV & System Alerts Column */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          
          {/* CCTV Feed */}
          <div className="glass-panel">
            <div className="panel-header" style={{ marginBottom: '10px' }}>
              <h3 className="panel-title" style={{ fontSize: '1rem' }}><Eye size={18} /> CCTV Live Drone Feed</h3>
            </div>
            
            <div className="drone-feed-sim">
              <div className="drone-scanline"></div>
              <div className="drone-overlay-text">
                SYS: ACTIVE // AUTO-TRACKING<br />
                DRONE-CAM-03 // CONCOURSE A<br />
                ZOOM: 2.4X // RESOLUTION: 4K<br />
                ALT: 45m
              </div>
              <svg width="100%" height="100%" style={{ background: '#03050c' }}>
                <ellipse cx="150" cy="125" rx="80" ry="50" fill="none" stroke="rgba(0, 242, 254, 0.2)" strokeWidth="1.5" />
                <circle cx="150" cy="125" r="10" fill="none" stroke="#ef4444" strokeWidth="1" strokeDasharray="3" />
                {/* Simulated grid lines */}
                <line x1="150" y1="20" x2="150" y2="230" stroke="rgba(255,255,255,0.05)" />
                <line x1="20" y1="125" x2="280" y2="125" stroke="rgba(255,255,255,0.05)" />
              </svg>
            </div>
          </div>

          {/* AI Decision Helper */}
          <div className="glass-panel" style={{ flexGrow: 1 }}>
            <div className="panel-header" style={{ marginBottom: '10px' }}>
              <h3 className="panel-title" style={{ fontSize: '1rem', color: 'var(--primary)' }}><Brain size={18} /> AI Operating Suggestion</h3>
            </div>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <div>
                <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: 700 }}>{aiSuggestion.title}</span>
                <p style={{ fontSize: '0.8rem', color: 'var(--text-main)', marginTop: '4px', lineHeight: 1.4 }}>
                  {aiSuggestion.desc}
                </p>
              </div>

              <button 
                className="btn-primary" 
                style={{ width: '100%', justifyContent: 'center' }} 
                onClick={executeAiPlan}
                disabled={aiSuggestion.executed}
              >
                <CheckCircle2 size={16} /> {aiSuggestion.executed ? 'Mitigation Plan Deployed' : 'Approve & Execute Redirect Plan'}
              </button>
            </div>
          </div>

        </div>

        {/* AI Scenario Simulator Column */}
        <div className="glass-panel" style={{ display: 'flex', flexDirection: 'column' }}>
          <div className="panel-header">
            <h2 className="panel-title"><Cpu size={18} /> AI Scenario Simulator</h2>
            <span style={{ fontSize: '0.8rem', color: 'var(--secondary)', fontWeight: 700 }}>Gemini Predictive Core</span>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '15px', flexGrow: 1 }}>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
              Simulate operational stadium stress-tests. Gemini evaluates sensor thresholds, predicts fan congestion points, and generates structured mitigation policies.
            </p>

            <div style={{ display: 'flex', gap: '8px' }}>
              {scenarios.map((s, idx) => (
                <button 
                  key={idx} 
                  className="btn-secondary" 
                  style={{ padding: '6px 12px', fontSize: '0.75rem' }}
                  onClick={() => {
                    setSimulationPrompt(s.prompt);
                    handleRunSimulation(s.prompt);
                  }}
                >
                  {s.title}
                </button>
              ))}
            </div>

            <div style={{ display: 'flex', gap: '10px' }}>
              <input 
                type="text" 
                className="chat-input"
                style={{ flexGrow: 1 }}
                value={simulationPrompt}
                onChange={(e) => setSimulationPrompt(e.target.value)}
                placeholder="Describe scenario (e.g. what if solar array shuts down?)"
              />
              <button className="btn-primary" onClick={() => handleRunSimulation()} style={{ padding: '12px 18px' }} disabled={isSimulating}>
                <Play size={14} style={{ marginRight: '4px' }} /> Run
              </button>
            </div>

            {/* Simulation Results Display */}
            {isSimulating && (
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', flexGrow: 1 }}>
                <Server size={32} className="animate-pulse text-[#00f2fe]" style={{ marginRight: '10px' }} />
                <span style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>Running simulation engines and calculating crowd paths...</span>
              </div>
            )}

            {simResults && (
              <div style={{
                background: 'rgba(5, 7, 15, 0.6)',
                border: '1px solid rgba(255,255,255,0.05)',
                borderRadius: '8px',
                padding: '15px',
                display: 'flex',
                flexDirection: 'column',
                gap: '12px',
                overflowY: 'auto',
                maxHeight: '250px'
              }}>
                <div>
                  <span style={{ fontSize: '0.75rem', color: 'var(--accent)', fontWeight: 700 }}>PREDICTED OPERATIONAL IMPACT</span>
                  <p style={{ fontSize: '0.85rem', color: 'var(--text-main)', marginTop: '4px', lineHeight: 1.4 }}>{simResults.impact}</p>
                </div>

                <div>
                  <span style={{ fontSize: '0.75rem', color: 'var(--primary)', fontWeight: 700 }}>GENERATED MITIGATION PLAN</span>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginTop: '6px' }}>
                    {simResults.mitigation.map((m, idx) => (
                      <div key={idx} style={{ display: 'flex', gap: '8px', fontSize: '0.8rem' }}>
                        <span style={{ color: 'var(--primary)', fontWeight: 700 }}>➔</span>
                        <span style={{ color: 'var(--text-muted)' }}>{m}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

      </div>

    </div>
  );
}
