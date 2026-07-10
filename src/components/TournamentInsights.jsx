import React, { useState } from 'react';
import { Sparkles, FileSpreadsheet, Download, Printer, BarChart3 } from 'lucide-react';

export default function TournamentInsights() {
  const [reportGenerated, setReportGenerated] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);

  const handleGenerate = () => {
    setIsGenerating(true);
    setTimeout(() => {
      setReportGenerated(true);
      setIsGenerating(false);
    }, 1500);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="glass-panel" style={{ display: 'flex', flexDirection: 'column', minHeight: '450px' }}>
      <div className="panel-header">
        <h2 className="panel-title"><Sparkles size={18} /> AI Tournament Insights & Daily Reports</h2>
        <div style={{ display: 'flex', gap: '10px' }}>
          <button className="btn-secondary" onClick={handlePrint} disabled={!reportGenerated} style={{ padding: '6px 12px', fontSize: '0.8rem' }}>
            <Printer size={14} style={{ marginRight: '4px' }} /> Print
          </button>
          <button className="btn-primary" onClick={handleGenerate} disabled={isGenerating} style={{ padding: '6px 12px', fontSize: '0.8rem' }}>
            <Sparkles size={14} style={{ marginRight: '4px' }} /> {reportGenerated ? 'Re-generate Report' : 'Generate Daily Report'}
          </button>
        </div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', flexGrow: 1 }}>
        {isGenerating ? (
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', flexGrow: 1, gap: '15px' }}>
            <Sparkles size={32} className="animate-spin text-[#00f2fe]" />
            <span style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>Gemini scanning telemetry databases and calculating sentiments...</span>
          </div>
        ) : reportGenerated ? (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            
            {/* Executive Summary Card */}
            <div style={{ padding: '15px', background: 'rgba(0, 242, 254, 0.05)', border: '1px solid rgba(0, 242, 254, 0.2)', borderRadius: '8px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.85rem', fontWeight: 700, color: 'var(--primary)', marginBottom: '5px' }}>
                <Sparkles size={14} /> AI Executive Summary
              </div>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-main)', lineHeight: 1.4 }}>
                FIFA Match Day 4 concluded successfully at MetLife Smart Stadium. Attendance peaked at 42,350 at 12:15. Operations ran smoothly with Gate C turnstiles registering the fastest passage. Concourse Concession Stand 2 saw highest volume sales. Fan sentiment was overwhelmingly positive, with minor transit bottlenecks resolved using backup shuttles.
              </p>
            </div>

            {/* Structured Insights Tables */}
            <div className="grid-3" style={{ gap: '15px' }}>
              
              <div style={{ padding: '12px', background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.05)', borderRadius: '8px' }}>
                <div style={{ fontWeight: 700, fontSize: '0.85rem', marginBottom: '8px', color: 'var(--secondary)' }}>Fan Sentiment</div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', fontSize: '0.8rem' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}><span>Positive (Excited)</span><span style={{ color: 'var(--color-success)', fontWeight: 600 }}>82%</span></div>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}><span>Neutral</span><span style={{ color: 'var(--text-muted)' }}>12%</span></div>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}><span>Negative (Transit delays)</span><span style={{ color: '#ef4444', fontWeight: 600 }}>6%</span></div>
                </div>
              </div>

              <div style={{ padding: '12px', background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.05)', borderRadius: '8px' }}>
                <div style={{ fontWeight: 700, fontSize: '0.85rem', marginBottom: '8px', color: 'var(--secondary)' }}>Food & Concessions</div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', fontSize: '0.8rem' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}><span>Most popular item</span><span style={{ fontWeight: 600 }}>Cyber Burgers</span></div>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}><span>Concession Revenue</span><span style={{ color: 'var(--primary)', fontWeight: 600 }}>$142,500</span></div>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}><span>Avg. Food Queue wait</span><span>4.2 mins</span></div>
                </div>
              </div>

              <div style={{ padding: '12px', background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.05)', borderRadius: '8px' }}>
                <div style={{ fontWeight: 700, fontSize: '0.85rem', marginBottom: '8px', color: 'var(--secondary)' }}>Volunteer Performance</div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', fontSize: '0.8rem' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}><span>Active volunteers</span><span>84</span></div>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}><span>Incidents resolved</span><span style={{ color: 'var(--color-success)', fontWeight: 600 }}>12</span></div>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}><span>ADA help dispatches</span><span>4</span></div>
                </div>
              </div>

            </div>

            {/* Lost and Found summaries */}
            <div style={{ border: '1px solid rgba(255,255,255,0.05)', borderRadius: '8px', padding: '12px', background: 'rgba(5,7,15,0.4)', fontSize: '0.8rem' }}>
              <div style={{ fontWeight: 600, color: '#fff', marginBottom: '6px' }}>Lost & Found Telemetry Log</div>
              <span style={{ color: 'var(--text-muted)' }}>
                4 cellphones reported lost, 2 retrieved and returned to owners at Safety Desk Gate B. 1 lost keys log active in Section 112.
              </span>
            </div>

          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', flexGrow: 1, color: 'var(--text-muted)', textAlign: 'center' }}>
            <FileSpreadsheet size={48} style={{ opacity: 0.3, marginBottom: '15px' }} />
            <div style={{ fontWeight: 700, color: '#fff' }}>No Report Active</div>
            <p style={{ fontSize: '0.8rem', maxWidth: '320px', marginTop: '5px', lineHeight: 1.4 }}>
              Click the "Generate Daily Report" button at the top right to compile all telemetry and volunteer insights into a structured AI report.
            </p>
          </div>
        )}
      </div>

    </div>
  );
}
