import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, Legend, LineChart, Line } from 'recharts';
import { BarChart3, LineChart as ChartIcon, Zap } from 'lucide-react';

export default function Analytics() {
  // Mock Data: Hourly Crowd Flow
  const crowdData = [
    { hour: '09:00', visitors: 12000, wait: 2 },
    { hour: '10:00', visitors: 22000, wait: 4 },
    { hour: '11:00', visitors: 38000, wait: 8 },
    { hour: '12:00', visitors: 42350, wait: 6 },
    { hour: '13:00', visitors: 41800, wait: 5 },
    { hour: '14:00', visitors: 42300, wait: 7 }
  ];

  // Mock Data: Power Grid (Solar vs Grid Draw)
  const powerData = [
    { hour: '09:00', solar: 280, grid: 450 },
    { hour: '10:00', solar: 320, grid: 480 },
    { hour: '11:00', solar: 380, grid: 500 },
    { hour: '12:00', solar: 340, grid: 510 },
    { hour: '13:00', solar: 310, grid: 490 },
    { hour: '14:00', solar: 290, grid: 460 }
  ];

  // Mock Data: Transport Modes
  const transportData = [
    { mode: 'Metro Line', count: 18500 },
    { mode: 'Shuttle Buses', count: 12000 },
    { mode: 'Private Vehicles', count: 8500 },
    { mode: 'Rideshare VIP', count: 3350 }
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', paddingBottom: '30px' }}>
      
      {/* Upper Charts Row */}
      <div className="grid-2" style={{ gap: '20px' }}>
        
        {/* Visitor Curve & Wait Times */}
        <div className="glass-panel" style={{ height: '320px', display: 'flex', flexDirection: 'column' }}>
          <div className="panel-header" style={{ marginBottom: '10px' }}>
            <h3 className="panel-title" style={{ fontSize: '1rem' }}><ChartIcon size={16} /> Live Visitor Attendance & Wait Curve</h3>
          </div>
          <div style={{ flexGrow: 1, width: '100%', height: '80%' }}>
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={crowdData}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.03)" />
                <XAxis dataKey="hour" stroke="var(--text-muted)" fontSize={11} />
                <YAxis stroke="var(--text-muted)" fontSize={11} />
                <Tooltip contentStyle={{ background: '#0e1330', borderColor: 'var(--border-color)' }} />
                <Legend />
                <Line type="monotone" dataKey="visitors" stroke="var(--primary)" strokeWidth={2.5} name="Total Attendance" dot={{ r: 4 }} />
                <Line type="monotone" dataKey="wait" stroke="var(--accent)" strokeWidth={2} name="Wait Time (min)" />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Solar Generation vs Grid Draw */}
        <div className="glass-panel" style={{ height: '320px', display: 'flex', flexDirection: 'column' }}>
          <div className="panel-header" style={{ marginBottom: '10px' }}>
            <h3 className="panel-title" style={{ fontSize: '1rem' }}><Zap size={16} /> Solar Generation vs Grid Feed (kW)</h3>
          </div>
          <div style={{ flexGrow: 1, width: '100%', height: '80%' }}>
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={powerData}>
                <defs>
                  <linearGradient id="solarGlow" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.4} />
                    <stop offset="95%" stopColor="#f59e0b" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="gridGlow" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="var(--secondary)" stopOpacity={0.4} />
                    <stop offset="95%" stopColor="var(--secondary)" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.03)" />
                <XAxis dataKey="hour" stroke="var(--text-muted)" fontSize={11} />
                <YAxis stroke="var(--text-muted)" fontSize={11} />
                <Tooltip contentStyle={{ background: '#0e1330', borderColor: 'var(--border-color)' }} />
                <Legend />
                <Area type="monotone" dataKey="solar" stroke="#f59e0b" fillOpacity={1} fill="url(#solarGlow)" name="Solar Arrays" />
                <Area type="monotone" dataKey="grid" stroke="var(--secondary)" fillOpacity={1} fill="url(#gridGlow)" name="Grid Power" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

      </div>

      {/* Bottom Chart: Transit Mode Share */}
      <div className="glass-panel" style={{ height: '300px', display: 'flex', flexDirection: 'column' }}>
        <div className="panel-header" style={{ marginBottom: '10px' }}>
          <h3 className="panel-title" style={{ fontSize: '1rem' }}><BarChart3 size={16} /> Post-Match Commute Distribution (Fans)</h3>
        </div>
        <div style={{ flexGrow: 1, width: '100%', height: '80%' }}>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={transportData}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.03)" />
              <XAxis dataKey="mode" stroke="var(--text-muted)" fontSize={11} />
              <YAxis stroke="var(--text-muted)" fontSize={11} />
              <Tooltip contentStyle={{ background: '#0e1330', borderColor: 'var(--border-color)' }} />
              <Bar dataKey="count" fill="var(--primary)" radius={[4, 4, 0, 0]} name="Expected Count" maxBarSize={60} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

    </div>
  );
}
