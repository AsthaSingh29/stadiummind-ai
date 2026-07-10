import React, { useState } from 'react';
import { useStadium } from '../context/StadiumContext';
import { Globe, Languages, Volume2, Sparkles } from 'lucide-react';

export default function MultilingualAI() {
  const { announcements, setAnnouncements, addLog } = useStadium();
  const [inputText, setInputText] = useState('Heavy congestion near Gate C. Please redirect to Gate B.');
  const [selectedLang, setSelectedLang] = useState('es');
  const [isTranslating, setIsTranslating] = useState(false);
  const [translatedText, setTranslatedText] = useState('');

  const languages = [
    { code: 'en', name: 'English' },
    { code: 'es', name: 'Spanish' },
    { code: 'fr', name: 'French' },
    { code: 'hi', name: 'Hindi' },
    { code: 'ar', name: 'Arabic' },
    { code: 'ja', name: 'Japanese' },
    { code: 'de', name: 'German' },
    { code: 'pt', name: 'Portuguese' },
    { code: 'zh', name: 'Chinese' },
    { code: 'it', name: 'Italian' }
  ];

  // Mock translation database for common terms, fallback to simple translation simulation
  const mockTranslations = {
    'heavy congestion near gate c. please redirect to gate b.': {
      es: 'Fuerte congestión cerca de la Puerta C. Por favor, diríjase a la Puerta B.',
      fr: 'Forte congestion près de la porte C. Veuillez vous rediriger vers la porte B.',
      hi: 'गेट सी के पास भारी भीड़ है। कृपया गेट बी की ओर जाएं।',
      ar: 'ازدحام شديد بالقرب من البوابة C. يرجى التوجه إلى البوابة B.',
      ja: 'ゲートC付近が大変混雑しています。ゲートBへ迂回してください。'
    }
  };

  const handleTranslate = () => {
    if (!inputText.trim()) return;
    setIsTranslating(true);
    setTranslatedText('');

    setTimeout(() => {
      const normalized = inputText.trim().toLowerCase();
      let translation = '';
      if (mockTranslations[normalized] && mockTranslations[normalized][selectedLang]) {
        translation = mockTranslations[normalized][selectedLang];
      } else {
        // Fallback generator mimicking language character styles
        const prefixMap = {
          es: '[Translación] ',
          fr: '[Traduction] ',
          hi: '[अनुवाद] ',
          ar: '[ترجمة] ',
          ja: '[翻訳] ',
          de: '[Übersetzung] ',
          pt: '[Tradução] ',
          zh: '[翻译] ',
          it: '[Traduzione] '
        };
        translation = `${prefixMap[selectedLang] || ''}${inputText} (Simulated Translation to ${languages.find(l => l.code === selectedLang)?.name})`;
      }

      setTranslatedText(translation);
      setIsTranslating(false);
      addLog(`Announcement translated to ${selectedLang}`, 'info');
    }, 1000);
  };

  const publishAnnouncement = () => {
    if (!inputText.trim()) return;
    
    // Add current text to global announcements
    const time = new Date().toLocaleTimeString().substring(0, 5);
    setAnnouncements(prev => [
      { id: Date.now(), text: inputText, time },
      ...prev
    ]);
    addLog(`New multilingual announcement published: "${inputText}"`, 'info');
    alert('Announcement published across all stadium display screens in English, Spanish, and French.');
  };

  const playVoice = (text) => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      
      // Attempt to map selectedLang code to speech voice locale
      const localeMap = {
        en: 'en-US', es: 'es-ES', fr: 'fr-FR', hi: 'hi-IN', ar: 'ar-AE', ja: 'ja-JP', de: 'de-DE', pt: 'pt-BR', zh: 'zh-CN', it: 'it-IT'
      };
      utterance.lang = localeMap[selectedLang] || 'en-US';
      window.speechSynthesis.speak(utterance);
    } else {
      alert('Text-to-speech not supported.');
    }
  };

  return (
    <div className="grid-2" style={{ gap: '20px' }}>
      
      {/* Live Translating Dashboard */}
      <div className="glass-panel" style={{ display: 'flex', flexDirection: 'column' }}>
        <div className="panel-header">
          <h2 className="panel-title"><Languages size={18} /> Announcement Translator</h2>
          <span style={{ fontSize: '0.8rem', color: 'var(--primary)' }}>Gemini Multilingual</span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '15px', flexGrow: 1 }}>
          <div>
            <label style={{ fontSize: '0.75rem', color: 'var(--text-muted)', display: 'block', marginBottom: '5px' }}>ANNOUNCEMENT TEXT (ENGLISH)</label>
            <textarea
              className="chat-input"
              style={{ width: '100%', height: '80px', fontFamily: 'inherit', resize: 'none' }}
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
            />
          </div>

          <div>
            <label style={{ fontSize: '0.75rem', color: 'var(--text-muted)', display: 'block', marginBottom: '5px' }}>TARGET LANGUAGE</label>
            <select
              value={selectedLang}
              onChange={(e) => setSelectedLang(e.target.value)}
              className="chat-input"
              style={{ padding: '8px 12px', background: 'rgba(8,12,28,0.8)', fontSize: '0.85rem' }}
            >
              {languages.map((l) => (
                <option key={l.code} value={l.code}>{l.name}</option>
              ))}
            </select>
          </div>

          <div style={{ display: 'flex', gap: '10px' }}>
            <button className="btn-primary" onClick={handleTranslate} style={{ flexGrow: 1, justifyContent: 'center' }}>
              <Sparkles size={16} /> Translate Announcement
            </button>
            <button className="btn-secondary" onClick={publishAnnouncement}>
              Publish Broadcast
            </button>
          </div>

          {/* Translation Result Card */}
          {translatedText && (
            <div style={{
              marginTop: '10px',
              padding: '15px',
              background: 'rgba(0, 242, 254, 0.05)',
              border: '1px solid rgba(0, 242, 254, 0.2)',
              borderRadius: '8px',
              position: 'relative'
            }}>
              <span style={{ fontSize: '0.7rem', color: 'var(--primary)', fontWeight: 600 }}>TRANSLATED PREVIEW</span>
              <p style={{ fontSize: '0.9rem', color: '#fff', marginTop: '5px', lineHeight: 1.4 }}>{translatedText}</p>
              
              <button 
                onClick={() => playVoice(translatedText)}
                style={{
                  position: 'absolute', top: '12px', right: '12px',
                  background: 'transparent', border: 'none', cursor: 'pointer', color: 'var(--primary)'
                }}
                title="Play Audio Announcement"
              >
                <Volume2 size={16} />
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Broadcast Archive */}
      <div className="glass-panel" style={{ display: 'flex', flexDirection: 'column' }}>
        <div className="panel-header">
          <h2 className="panel-title"><Globe size={18} /> Active Screen Broadcasts</h2>
          <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Stadium screens sync</span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', flexGrow: 1, overflowY: 'auto' }}>
          {announcements.map((a) => (
            <div key={a.id} style={{
              padding: '10px 14px',
              background: 'rgba(255,255,255,0.02)',
              borderLeft: '3px solid var(--secondary)',
              borderRadius: '0 8px 8px 0',
              fontSize: '0.85rem'
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px', fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                <span>Broadcast Scheduled</span>
                <span>{a.time}</span>
              </div>
              <p style={{ color: 'var(--text-main)', lineHeight: 1.3 }}>{a.text}</p>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}
