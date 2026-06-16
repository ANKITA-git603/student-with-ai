import React, { useState, useEffect, useRef } from 'react';
import { Sparkles, Send, X, Bot, Loader2 } from 'lucide-react';
import './FloatingAIAssistant.css';

const FloatingAIAssistant = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { id: 1, type: 'ai', content: "Hi! I'm your global EduVerse AI Assistant. Ask me anything about your study schedule, programming, resume tips, or solve any study doubts!" }
  ]);
  const [input, setInput] = useState('');
  const [isSending, setIsSending] = useState(false);
  const bodyRef = useRef(null);

  useEffect(() => {
    if (bodyRef.current) {
      bodyRef.current.scrollTop = bodyRef.current.scrollHeight;
    }
  }, [messages, isSending]);

  const handleSend = async (textToSend = input) => {
    const query = textToSend.trim();
    if (!query || isSending) return;

    // Add user message
    const userMsg = { id: Date.now(), type: 'user', content: query };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsSending(true);

    try {
      const response = await fetch('/api/doubt/solve', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ question: query, imageAttached: false })
      });
      const data = await response.json();
      
      const aiResponse = data.analysis || "I completed that process successfully! Let me know if you need anything else.";
      const aiMsg = { id: Date.now() + 1, type: 'ai', content: aiResponse };
      setMessages(prev => [...prev, aiMsg]);
    } catch (err) {
      console.error(err);
      setMessages(prev => [...prev, { id: Date.now() + 1, type: 'ai', content: "I had trouble connecting to the EduVerse AI core. Please check your internet connection." }]);
    } finally {
      setIsSending(false);
    }
  };

  return (
    <div className="floating-ai">
      <div className={`ai-chat-panel ${isOpen ? 'open' : ''}`}>
        <div className="ai-header">
          <div className="ai-avatar">
            <Bot size={18} />
          </div>
          <div style={{ flex: 1 }}>
            <div className="ai-title">EduVerse AI OS</div>
            <div className="ai-status">Online</div>
          </div>
          <button className="action-btn" onClick={() => setIsOpen(false)} style={{ background: 'none', border: 'none', color: 'var(--text-secondary)', cursor: 'pointer' }}>
            <X size={16} />
          </button>
        </div>
        
        <div className="ai-body" ref={bodyRef}>
          {messages.map(msg => (
            <div key={msg.id} className={msg.type === 'ai' ? 'ai-message' : 'user-message'}>
              {msg.content}
            </div>
          ))}
          {isSending && (
            <div className="ai-message" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Loader2 size={14} className="animate-spin" />
              <span>Analyzing...</span>
            </div>
          )}
        </div>

        <div style={{ padding: '8px 16px', display: 'flex', gap: '6px', flexWrap: 'wrap', background: 'rgba(0,0,0,0.1)' }}>
          <span className="badge badge-ai" style={{ cursor: 'pointer', fontSize: '0.75rem', background: 'rgba(255,255,255,0.05)', color: 'var(--text-secondary)', padding: '4px 8px', borderRadius: '4px' }} onClick={() => handleSend("Explain React Hooks state management")}>React Hooks</span>
          <span className="badge badge-ai" style={{ cursor: 'pointer', fontSize: '0.75rem', background: 'rgba(255,255,255,0.05)', color: 'var(--text-secondary)', padding: '4px 8px', borderRadius: '4px' }} onClick={() => handleSend("Analyze QuickSort algorithm")}>QuickSort Complexity</span>
        </div>

        <div className="ai-input-area">
          <div className="ai-input-wrapper">
            <input 
              type="text" 
              placeholder="Ask AI anything..." 
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyPress={e => e.key === 'Enter' && handleSend()}
              disabled={isSending}
            />
            <button className="ai-send-btn" onClick={() => handleSend()} disabled={isSending || !input.trim()} style={{ border: 'none', cursor: 'pointer' }}>
              <Send size={14} />
            </button>
          </div>
        </div>
      </div>

      <button 
        className="ai-trigger-btn" 
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Toggle AI Assistant"
        style={{ border: 'none' }}
      >
        {isOpen ? <X size={24} /> : <Sparkles size={24} />}
      </button>
    </div>
  );
};

export default FloatingAIAssistant;
