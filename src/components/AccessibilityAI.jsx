import React, { useState } from 'react';
import { useStadium } from '../context/StadiumContext';
import { Accessibility, Eye, HelpCircle, Volume2, UserCheck, MessageSquareCode } from 'lucide-react';

export default function AccessibilityAI() {
  const { accessibility, setAccessibility, addLog } = useStadium();
  const [signingPhrase, setSigningPhrase] = useState('Welcome to the Smart Stadium. Enjoy your FIFA match!');
  const [isSigning, setIsSigning] = useState(false);

  const toggleAccess = (key) => {
    setAccessibility(prev => {
      const next = { ...prev, [key]: !prev[key] };
      addLog(`Accessibility option changed: ${key} is now ${next[key]}`, 'info');
      
      // Update global body class for active mode rendering
      if (key === 'contrast') {
        document.body.classList.toggle('high-contrast-mode', next.contrast);
      }
      if (key === 'largeFont') {
        document.body.classList.toggle('large-font', next.largeFont);
      }
      if (key === 'deuteranopia') {
        document.body.classList.remove('colorblind-protanopia', 'colorblind-tritanopia');
        document.body.classList.toggle('colorblind-deuteranopia', next.deuteranopia);
        if (next.deuteranopia) setAccessibility(p => ({ ...p, protanopia: false, tritanopia: false }));
      }
      if (key === 'protanopia') {
        document.body.classList.remove('colorblind-deuteranopia', 'colorblind-tritanopia');
        document.body.classList.toggle('colorblind-protanopia', next.protanopia);
        if (next.protanopia) setAccessibility(p => ({ ...p, deuteranopia: false, tritanopia: false }));
      }
      if (key === 'tritanopia') {
        document.body.classList.remove('colorblind-deuteranopia', 'colorblind-protanopia');
        document.body.classList.toggle('colorblind-tritanopia', next.tritanopia);
        if (next.tritanopia) setAccessibility(p => ({ ...p, deuteranopia: false, protanopia: false }));
      }
      
      return next;
    });
  };

  const triggerSignTest = (phrase) => {
    setSigningPhrase(phrase);
    setIsSigning(true);
    setTimeout(() => {
      setIsSigning(false);
    }, 4000);
  };

  return (
    <div className="grid-2" style={{ gap: '20px' }}>
      
      {/* Control panel */}
      <div className="glass-panel" style={{ display: 'flex', flexDirection: 'column' }}>
        <div className="panel-header">
          <h2 className="panel-title"><Accessibility size={18} /> Accessibility Preferences</h2>
          <span style={{ fontSize: '0.8rem', color: 'var(--primary)' }}>AI Auto-adaptation</span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
          
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px 0', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
            <div>
              <div style={{ fontWeight: 600, fontSize: '0.9rem' }}>High Contrast Mode</div>
              <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>High-visibility borders and white text</div>
            </div>
            <button 
              className={`btn-secondary ${accessibility.contrast ? 'active' : ''}`}
              style={{ padding: '6px 12px', fontSize: '0.8rem', borderColor: accessibility.contrast ? 'var(--primary)' : 'rgba(255,255,255,0.1)' }}
              onClick={() => toggleAccess('contrast')}
            >
              {accessibility.contrast ? 'ON' : 'OFF'}
            </button>
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px 0', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
            <div>
              <div style={{ fontWeight: 600, fontSize: '0.9rem' }}>Large Font Display</div>
              <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Increase size of labels, metrics, and menus</div>
            </div>
            <button 
              className={`btn-secondary ${accessibility.largeFont ? 'active' : ''}`}
              style={{ padding: '6px 12px', fontSize: '0.8rem', borderColor: accessibility.largeFont ? 'var(--primary)' : 'rgba(255,255,255,0.1)' }}
              onClick={() => toggleAccess('largeFont')}
            >
              {accessibility.largeFont ? 'ON' : 'OFF'}
            </button>
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px 0', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
            <div>
              <div style={{ fontWeight: 600, fontSize: '0.9rem' }}>Colorblind Adjustments</div>
              <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', display: 'flex', gap: '8px', marginTop: '4px' }}>
                <span 
                  onClick={() => toggleAccess('deuteranopia')} 
                  style={{ cursor: 'pointer', textDecoration: 'underline', color: accessibility.deuteranopia ? 'var(--primary)' : 'inherit' }}
                >Deuteranopia</span>
                <span 
                  onClick={() => toggleAccess('protanopia')} 
                  style={{ cursor: 'pointer', textDecoration: 'underline', color: accessibility.protanopia ? 'var(--primary)' : 'inherit' }}
                >Protanopia</span>
                <span 
                  onClick={() => toggleAccess('tritanopia')} 
                  style={{ cursor: 'pointer', textDecoration: 'underline', color: accessibility.tritanopia ? 'var(--primary)' : 'inherit' }}
                >Tritanopia</span>
              </div>
            </div>
            <Eye size={18} style={{ opacity: 0.5 }} />
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px 0', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
            <div>
              <div style={{ fontWeight: 600, fontSize: '0.9rem' }}>Speech Reader Engine</div>
              <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Synthesize speech descriptions of screen data</div>
            </div>
            <button 
              className={`btn-secondary ${accessibility.speechReader ? 'active' : ''}`}
              style={{ padding: '6px 12px', fontSize: '0.8rem', borderColor: accessibility.speechReader ? 'var(--primary)' : 'rgba(255,255,255,0.1)' }}
              onClick={() => toggleAccess('speechReader')}
            >
              {accessibility.speechReader ? 'ON' : 'OFF'}
            </button>
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px 0' }}>
            <div>
              <div style={{ fontWeight: 600, fontSize: '0.9rem' }}>Senior Citizen Mode</div>
              <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Extra large button panels and helper links</div>
            </div>
            <button 
              className={`btn-secondary ${accessibility.seniorMode ? 'active' : ''}`}
              style={{ padding: '6px 12px', fontSize: '0.8rem', borderColor: accessibility.seniorMode ? 'var(--primary)' : 'rgba(255,255,255,0.1)' }}
              onClick={() => toggleAccess('seniorMode')}
            >
              {accessibility.seniorMode ? 'ON' : 'OFF'}
            </button>
          </div>

        </div>
      </div>

      {/* Sign Language Avatar Simulator */}
      <div className="glass-panel" style={{ display: 'flex', flexDirection: 'column' }}>
        <div className="panel-header">
          <h2 className="panel-title"><MessageSquareCode size={18} /> Sign Language Avatar</h2>
          <span style={{ fontSize: '0.8rem', color: 'var(--secondary)' }}>ASL/BSL Interpreting</span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '15px', flexGrow: 1 }}>
          <div style={{ 
            height: '180px', 
            background: 'rgba(5,7,15,0.8)', 
            border: '1px solid rgba(255,255,255,0.05)', 
            borderRadius: '8px',
            position: 'relative',
            overflow: 'hidden',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}>
            {/* Gesture simulator graphic */}
            <div style={{
              display: 'flex',
              gap: '15px',
              animation: isSigning ? 'pulse-glow 1s infinite alternate' : 'none'
            }}>
              {/* Hand representation */}
              <div style={{
                width: '45px', height: '45px', borderRadius: '50%',
                border: '2px solid var(--primary)',
                background: 'rgba(0, 242, 254, 0.1)',
                display: 'flex', alignItems: 'center', justifyCenter: 'center', justifyContent: 'center',
                transform: isSigning ? 'translateY(-10px) rotate(15deg)' : 'none',
                transition: 'transform 0.3s ease'
              }}>👋</div>
              <div style={{
                width: '45px', height: '45px', borderRadius: '50%',
                border: '2px solid var(--secondary)',
                background: 'rgba(157, 78, 221, 0.1)',
                display: 'flex', alignItems: 'center', justifyCenter: 'center', justifyContent: 'center',
                transform: isSigning ? 'translateY(10px) rotate(-15deg)' : 'none',
                transition: 'transform 0.3s ease'
              }}>👋</div>
            </div>

            <div style={{
              position: 'absolute', bottom: '0', left: '0', width: '100%',
              background: 'rgba(0, 0, 0, 0.7)', padding: '8px', fontSize: '0.8rem',
              color: '#fff', textAlign: 'center', borderTop: '1px solid rgba(255,255,255,0.1)'
            }}>
              {isSigning ? `Signing: "${signingPhrase}"` : 'Interpreter Ready'}
            </div>
          </div>

          <div>
            <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Test Broadcast Subtitles</span>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginTop: '6px' }}>
              {[
                'Gates are open. Proceed to Section B.',
                'Emergency evacuation route triggered.',
                'Lost child report near Gate B concessions.'
              ].map((p, idx) => (
                <button
                  key={idx}
                  className="btn-secondary"
                  style={{ padding: '6px 12px', fontSize: '0.75rem' }}
                  onClick={() => triggerSignTest(p)}
                >
                  {p.substring(0, 24)}...
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

    </div>
  );
}
