import React, { useState, useRef, useEffect } from 'react';
import { useStadium } from '../context/StadiumContext';
import { Send, Mic, Volume2, Ticket, Sparkles, AlertCircle } from 'lucide-react';

export default function FanAssistant() {
  const { addLog, setActiveTab } = useStadium();
  const [messages, setMessages] = useState([
    { id: 1, sender: 'assistant', text: 'Hi! I am your StadiumMind AI Fan Assistant. I can help you find your seat, track concession stand wait times, translate announcements, navigate wheelchair-accessible routes, and plan your post-match transit. Ask me anything or scan your digital ticket!' }
  ]);
  const [inputText, setInputText] = useState('');
  const [isThinking, setIsThinking] = useState(false);
  const [isListening, setIsListening] = useState(false);
  
  const chatEndRef = useRef(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isThinking]);

  // Pre-configured Tickets for parsing simulation
  const sampleTickets = [
    { name: 'FIFA Ticket - Section B, Row 18', seat: 'Sec B, Row 18, Seat 102', gate: 'Gate A', pathInfo: 'Walk 120m via North Concourse' },
    { name: 'FIFA VIP Pass - Section C, Row 5', seat: 'Sec C, Row 5, Seat 12', gate: 'Gate C', pathInfo: 'Walk 60m via South VIP Elevator' },
    { name: 'Accessibility Pass - Section D, Row 2', seat: 'Sec D, Row 2, Seat 4', gate: 'Gate C', pathInfo: 'Walk 140m using wheelchair ramp Alpha' }
  ];

  const handleSend = async (text) => {
    if (!text.trim()) return;

    // User message
    const userMsg = { id: Date.now(), sender: 'user', text };
    setMessages(prev => [...prev, userMsg]);
    setInputText('');
    setIsThinking(true);

    // Simulate AI thinking and response mapping
    setTimeout(() => {
      let replyText = '';
      const prompt = text.toLowerCase();

      if (prompt.includes('seat')) {
        replyText = 'Seat located in Section B, Row 18. To get there, enter through Gate A (North Entrance), proceed 80 meters along the North Concourse, and take Stairwell 4 to the lower tier. Estimated walking time: 3 minutes. Heavy congestion near the concessions, use the outer ring pathway.';
      } else if (prompt.includes('washroom') || prompt.includes('toilet') || prompt.includes('restroom')) {
        replyText = 'The nearest washrooms are located behind Section 105 (Standard) and Section 108 (Wheelchair Accessible). Section 105 currently has a 3-minute queue, while Section 108 is clear.';
      } else if (prompt.includes('wheelchair') || prompt.includes('accessible')) {
        replyText = 'For a fully wheelchair-accessible route: Enter through Gate C (South Entrance), where a dedicated accessibility ramp is situated. Take Elevator 3 to Upper Deck tier. If you require on-ground support, press the Assistance button to notify our nearby Volunteer network.';
      } else if (prompt.includes('food') || prompt.includes('eat') || prompt.includes('concession')) {
        replyText = 'The nearest concession stand is Food Court East (adjacent to Section 112), serving burgers and soft drinks. Average wait time: 9 minutes. For a faster alternative, the sustainability-focused Green Grill behind Section 124 has a wait time of only 2 minutes.';
      } else if (prompt.includes('chant') || prompt.includes('singing')) {
        replyText = 'The South Stand fan zone is currently singing: "¡Vamos, vamos Selección!" followed by standard rhythmic drum chants. Fans in Section B are initiating a Wave! Join in the action!';
      } else if (prompt.includes('taxi') || prompt.includes('metro') || prompt.includes('transit') || prompt.includes('uber')) {
        replyText = 'After the match, Metro shuttle lines will run every 3 minutes from Plaza West. To catch a rideshare, navigate to Zone 4 Parking. Note: If you leave in the next 10 minutes, your travel time is estimated at 15 minutes. Waiting until final whistle may increase travel time by 25 minutes.';
      } else if (prompt.includes('first aid') || prompt.includes('medical') || prompt.includes('hurt')) {
        replyText = 'Medical Bay Alpha is located on the ground concourse level near Gate D. If this is an urgent emergency, click the red SOS alert button in your sidebar to immediately summon the medical rapid response team to your GPS location.';
      } else if (prompt.includes('child') || prompt.includes('lost')) {
        replyText = 'For lost children, please proceed immediately to the Safety Desk near Gate B, or notify any volunteer wearing a bright green vest. Our operations team has triggered a missing child notification network across all staff screens.';
      } else {
        replyText = `I have processed your inquiry about "${text}". According to the tournament telemetry: All gates are running normally with Gate C being the fastest. Let me know if you would like me to generate a route or coordinate transport.`;
      }

      setMessages(prev => [...prev, { id: Date.now() + 1, sender: 'assistant', text: replyText }]);
      setIsThinking(false);
      addLog(`AI Fan Assistant responded to query: "${text.substring(0, 30)}..."`, 'info');
    }, 1200);
  };

  // Ticket scan simulation
  const handleTicketSelect = (ticket) => {
    setIsThinking(true);
    setMessages(prev => [
      ...prev,
      { id: Date.now(), sender: 'user', text: `Scan Ticket: ${ticket.name}` }
    ]);

    setTimeout(() => {
      const response = `Ticket Parsed successfully! Seat details: ${ticket.seat}. Recommended Entrance: ${ticket.gate}. Navigation: ${ticket.pathInfo}. Click below to draw this navigation path on the live map.`;
      setMessages(prev => [
        ...prev,
        {
          id: Date.now() + 1,
          sender: 'assistant',
          text: response,
          action: { text: 'Draw Route on Map', tab: 'navigation' }
        }
      ]);
      setIsThinking(false);
      addLog(`Ticket scanned and parsed: ${ticket.seat}`, 'info');
    }, 1500);
  };

  // Text-To-Speech using Web Speech API
  const handleSpeak = (text) => {
    if ('speechSynthesis' in window) {
      // Cancel previous speech
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = 1.0;
      utterance.pitch = 1.0;
      window.speechSynthesis.speak(utterance);
    } else {
      alert('Text-to-speech is not supported in this browser.');
    }
  };

  // Speech-To-Text simulator
  const startVoiceRecognition = () => {
    if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
      const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
      const recognition = new SpeechRecognition();
      recognition.lang = 'en-US';
      recognition.interimResults = false;
      recognition.maxAlternatives = 1;

      setIsListening(true);
      recognition.start();

      recognition.onresult = (event) => {
        const speechToText = event.results[0][0].transcript;
        setInputText(speechToText);
        setIsListening(false);
      };

      recognition.onerror = (e) => {
        console.error(e);
        setIsListening(false);
      };

      recognition.onend = () => {
        setIsListening(false);
      };
    } else {
      // Mock Speech recognition if not supported
      setIsListening(true);
      setTimeout(() => {
        setInputText('Where is the nearest food court and what is the waiting time?');
        setIsListening(false);
      }, 2000);
    }
  };

  return (
    <div className="grid-2" style={{ gridTemplateColumns: '1fr 320px', height: 'calc(100vh - 120px)', gap: '20px' }}>
      
      {/* Chat UI Panel */}
      <div className="glass-panel chat-container">
        <div className="panel-header">
          <h2 className="panel-title">
            <Sparkles className="text-[#00f2fe]" /> Fan Assistant Chat
          </h2>
          <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Powered by Gemini 1.5</span>
        </div>

        <div className="chat-history">
          {messages.map((m) => (
            <div key={m.id} className={`chat-bubble ${m.sender}`}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '15px' }}>
                <span>{m.text}</span>
                {m.sender === 'assistant' && (
                  <button 
                    onClick={() => handleSpeak(m.text)} 
                    style={{ background: 'transparent', border: 'none', cursor: 'pointer', color: 'var(--text-muted)' }}
                    title="Speak Response"
                  >
                    <Volume2 size={16} />
                  </button>
                )}
              </div>
              {m.action && (
                <div style={{ marginTop: '12px' }}>
                  <button 
                    className="btn-primary" 
                    style={{ padding: '6px 12px', fontSize: '0.8rem' }}
                    onClick={() => setActiveTab(m.action.tab)}
                  >
                    {m.action.text}
                  </button>
                </div>
              )}
            </div>
          ))}
          {isThinking && (
            <div className="chat-bubble ai-thinking">
              <Sparkles size={16} className="animate-spin" style={{ color: 'var(--primary)' }} />
              <span>Gemini is generating response...</span>
            </div>
          )}
          <div ref={chatEndRef} />
        </div>

        <div className="chat-input-bar">
          <button 
            className="btn-secondary" 
            style={{ padding: '12px', borderRadius: '8px', color: isListening ? '#ef4444' : 'var(--text-main)' }}
            onClick={startVoiceRecognition}
            title="Voice Commands"
          >
            <Mic size={18} />
          </button>
          <input 
            type="text" 
            className="chat-input" 
            placeholder={isListening ? "Listening..." : "Ask: 'Where is my seat?', 'Nearest first aid'..."} 
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend(inputText)}
          />
          <button 
            className="btn-primary" 
            style={{ borderRadius: '8px', padding: '12px 18px' }}
            onClick={() => handleSend(inputText)}
          >
            <Send size={18} />
          </button>
        </div>
      </div>

      {/* Ticket Scanner + Help Helper Sidebar */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
        
        {/* Ticket Scanner Card */}
        <div className="glass-panel">
          <div className="panel-header" style={{ marginBottom: '10px' }}>
            <h3 style={{ fontSize: '1rem', fontWeight: 700 }} className="panel-title">
              <Ticket size={18} /> Ticket Scanner
            </h3>
          </div>
          <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: '15px' }}>
            Select a mock digital ticket to scan. StadiumMind AI will parse the seat and coordinates to guide you.
          </p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {sampleTickets.map((t, idx) => (
              <button 
                key={idx} 
                className="btn-secondary" 
                style={{ justifyContent: 'flex-start', padding: '10px', fontSize: '0.8rem' }}
                onClick={() => handleTicketSelect(t)}
              >
                <Ticket size={14} style={{ marginRight: '6px' }} />
                {t.name}
              </button>
            ))}
          </div>
        </div>

        {/* Quick Prompts Panel */}
        <div className="glass-panel" style={{ flexGrow: 1 }}>
          <div className="panel-header" style={{ marginBottom: '10px' }}>
            <h3 style={{ fontSize: '1rem', fontWeight: 700 }} className="panel-title">
              <AlertCircle size={18} /> Quick Suggestions
            </h3>
          </div>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {[
              'Where is my seat?',
              'Nearest washroom',
              'Nearest food court',
              'Wheelchair route',
              'Metro timings and shuttles',
              'Translate match announcements',
              'What chants are fans singing?',
              'Lost child emergency desk'
            ].map((q, idx) => (
              <button
                key={idx}
                style={{
                  background: 'transparent',
                  border: 'none',
                  color: 'var(--text-muted)',
                  textAlign: 'left',
                  fontSize: '0.8rem',
                  cursor: 'pointer',
                  padding: '6px',
                  borderRadius: '4px',
                  transition: '0.2s'
                }}
                onClick={() => handleSend(q)}
                onMouseOver={(e) => e.target.style.color = '#fff'}
                onMouseOut={(e) => e.target.style.color = 'var(--text-muted)'}
              >
                ➔ {q}
              </button>
            ))}
          </div>
        </div>

      </div>

    </div>
  );
}
