import React from 'react';
import { StadiumProvider, useStadium } from './context/StadiumContext';
import Home from './components/Home';
import Dashboard from './components/Dashboard';
import FanAssistant from './components/FanAssistant';
import Navigation from './components/Navigation';
import CrowdHeatmap from './components/CrowdHeatmap';
import TransportAI from './components/TransportAI';
import AccessibilityAI from './components/AccessibilityAI';
import MultilingualAI from './components/MultilingualAI';
import VolunteerAI from './components/VolunteerAI';
import OperationsCenter from './components/OperationsCenter';
import SustainabilityAI from './components/SustainabilityAI';
import EmergencyAI from './components/EmergencyAI';
import TournamentInsights from './components/TournamentInsights';
import Analytics from './components/Analytics';
import AdminPanel from './components/AdminPanel';

import { 
  Home as HomeIcon, Eye, Sparkles, Compass, Activity, Train, 
  Accessibility, Languages, Users, Shield, Leaf, AlertOctagon, 
  FileSpreadsheet, BarChart3, Settings, ShieldAlert, Zap, CloudSun
} from 'lucide-react';

function StadiumMindApp() {
  const { 
    activeTab, setActiveTab, 
    visitorsCount, parkingOccupancy, averageWaitTime, solarGeneration,
    emergencyLevel, triggerSOS, resetEmergency, activeAlert,
    accessibility
  } = useStadium();

  // Navigation config mapping icons to tabs
  const navItems = [
    { id: 'home', label: 'Home', icon: <HomeIcon size={16} />, category: 'Overview' },
    { id: 'dashboard', label: 'Digital Twin', icon: <Eye size={16} />, category: 'Overview' },
    { id: 'analytics', label: 'Analytics', icon: <BarChart3 size={16} />, category: 'Overview' },
    
    { id: 'assistant', label: 'AI Fan Assistant', icon: <Sparkles size={16} />, category: 'Fan Experience' },
    { id: 'navigation', label: 'Smart Navigation', icon: <Compass size={16} />, category: 'Fan Experience' },
    { id: 'transport', label: 'Transport AI', icon: <Train size={16} />, category: 'Fan Experience' },
    { id: 'accessibility', label: 'Accessibility AI', icon: <Accessibility size={16} />, category: 'Fan Experience' },
    { id: 'multilingual', label: 'Multilingual AI', icon: <Languages size={16} />, category: 'Fan Experience' },
    
    { id: 'operations', label: 'Operations Center', icon: <Shield size={16} />, category: 'Venue Staff' },
    { id: 'crowd', label: 'Crowd Heatmap', icon: <Activity size={16} />, category: 'Venue Staff' },
    { id: 'volunteer', label: 'Volunteer AI', icon: <Users size={16} />, category: 'Venue Staff' },
    { id: 'sustainability', label: 'Sustainability AI', icon: <Leaf size={16} />, category: 'Venue Staff' },
    
    { id: 'emergency', label: 'Emergency AI', icon: <AlertOctagon size={16} />, category: 'Safety & Administration' },
    { id: 'insights', label: 'Tournament Insights', icon: <FileSpreadsheet size={16} />, category: 'Safety & Administration' },
    { id: 'admin', label: 'Admin Panel', icon: <Settings size={16} />, category: 'Safety & Administration' }
  ];

  // Group items by category
  const categories = ['Overview', 'Fan Experience', 'Venue Staff', 'Safety & Administration'];

  // Switch-case view renderer
  const renderView = () => {
    switch (activeTab) {
      case 'home': return <Home />;
      case 'dashboard': return <Dashboard />;
      case 'assistant': return <FanAssistant />;
      case 'navigation': return <Navigation />;
      case 'crowd': return <CrowdHeatmap />;
      case 'transport': return <TransportAI />;
      case 'accessibility': return <AccessibilityAI />;
      case 'multilingual': return <MultilingualAI />;
      case 'volunteer': return <VolunteerAI />;
      case 'operations': return <OperationsCenter />;
      case 'sustainability': return <SustainabilityAI />;
      case 'emergency': return <EmergencyAI />;
      case 'insights': return <TournamentInsights />;
      case 'analytics': return <Analytics />;
      case 'admin': return <AdminPanel />;
      default: return <Home />;
    }
  };

  const getActiveTabTitle = () => {
    const active = navItems.find(item => item.id === activeTab);
    return active ? active.label : 'Home';
  };

  return (
    <div className={`os-container`}>
      
      {/* Sidebar Navigation */}
      <aside className="os-sidebar">
        <div className="sidebar-header">
          <div className="sidebar-logo">
            🏟️ StadiumMind AI
          </div>
        </div>

        <nav className="sidebar-nav">
          {categories.map((cat) => (
            <div key={cat} style={{ display: 'flex', flexDirection: 'column' }}>
              <div className="nav-category">{cat}</div>
              {navItems.filter(item => item.category === cat).map(item => (
                <div 
                  key={item.id} 
                  className={`nav-item ${activeTab === item.id ? 'active' : ''}`}
                  onClick={() => setActiveTab(item.id)}
                >
                  {item.icon}
                  {item.label}
                </div>
              ))}
            </div>
          ))}
        </nav>

        <div className="sidebar-footer">
          <button className="sos-trigger-btn" onClick={() => triggerSOS('Emergency SOS Triggered by Staff')}>
            <ShieldAlert size={16} /> EMERGENCY SOS
          </button>
        </div>
      </aside>

      {/* Top Bar Area */}
      <header className="os-topbar">
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <h1 style={{ fontSize: '1.2rem', fontWeight: 700, fontFamily: 'var(--font-heading)' }}>
            {getActiveTabTitle()}
          </h1>
          <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>FIFA World Cup 2026 Operations Console</span>
        </div>

        {/* Telemetry Metrics Bar */}
        <div className="topbar-telemetry">
          <div className="telemetry-mini-card">
            <span>Visitors:</span>
            <span className="val">{visitorsCount.toLocaleString()}</span>
          </div>

          <div className="telemetry-mini-card">
            <span>Parking:</span>
            <span className="val">{parkingOccupancy}%</span>
          </div>

          <div className="telemetry-mini-card">
            <span>Wait Time:</span>
            <span className="val" style={{ color: averageWaitTime > 10 ? 'var(--color-error)' : 'var(--primary)' }}>
              {averageWaitTime} min
            </span>
          </div>

          <div className="telemetry-mini-card">
            <Zap size={12} className="text-[#f59e0b]" style={{ color: '#f59e0b' }} />
            <span>Solar:</span>
            <span className="val" style={{ color: '#f59e0b' }}>{solarGeneration}kW</span>
          </div>

          <div className="telemetry-mini-card">
            <CloudSun size={12} className="text-[#10b981]" style={{ color: '#10b981' }} />
            <span>Air:</span>
            <span className="val" style={{ color: '#10b981' }}>Good</span>
          </div>
        </div>

        {/* Action Controls */}
        <div className="topbar-controls">
          <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Simulation Active</span>
          <span style={{ display: 'inline-block', width: '8px', height: '8px', borderRadius: '50%', background: 'var(--color-success)', boxShadow: '0 0 10px var(--color-success)' }}></span>
        </div>
      </header>

      {/* Main Panel Viewport */}
      <main className="os-main">
        {/* Warning SOS Banner if triggered */}
        {emergencyLevel === 2 && (
          <div className="sos-alert-banner" style={{ marginBottom: '20px', borderRadius: '8px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <ShieldAlert size={20} />
              <span>{activeAlert?.message || 'CRITICAL SOS EMERGENCY EVACUATION ACTIVE!'}</span>
            </div>
            <button className="btn-secondary" style={{ background: '#fff', color: '#000', padding: '4px 12px', fontSize: '0.75rem' }} onClick={resetEmergency}>
              Dismiss Alert
            </button>
          </div>
        )}

        {renderView()}
      </main>

    </div>
  );
}

export default function App() {
  return (
    <StadiumProvider>
      <StadiumMindApp />
    </StadiumProvider>
  );
}
