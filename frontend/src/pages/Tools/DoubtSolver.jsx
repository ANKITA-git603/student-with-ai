import React, { useState, useRef, useEffect } from 'react';
import Navbar from '../../components/layout/Navbar';
import { Camera, Send, Sparkles, User, Image as ImageIcon, Loader2, Clipboard, Check } from 'lucide-react';
import './DoubtSolver.css';

const DoubtSolver = () => {
  const [messages, setMessages] = useState([
    { id: 1, type: 'ai', content: "Hi! I'm your EduVerse AI Tutor. Snap a picture of a problem or type your question below, and let's solve it together!" }
  ]);
  const [input, setInput] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [previewImage, setPreviewImage] = useState(null);
  const [copiedId, setCopiedId] = useState(null);
  const chatEndRef = useRef(null);
  const fileInputRef = useRef(null);

  const scrollToBottom = () => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isProcessing]);

  const handleSend = async (text = input) => {
    if (!text.trim() && !previewImage && !isProcessing) return;

    const userMessage = { 
      id: Date.now(), 
      type: 'user', 
      content: text || "Analyzed an image problem.",
      image: previewImage 
    };
    
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setPreviewImage(null);
    setIsProcessing(true);

    try {
      const response = await fetch('/api/doubt/solve', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          question: text,
          imageAttached: !!previewImage 
        })
      });
      
      const data = await response.json();
      
      const aiMessage = { 
        id: Date.now() + 1, 
        type: 'ai', 
        content: data.analysis,
        steps: data.steps,
        code: data.codeSnippet
      };
      
      setMessages(prev => [...prev, aiMessage]);
    } catch (err) {
      console.error(err);
      setMessages(prev => [...prev, { id: Date.now()+1, type: 'ai', content: "Sorry, I encountered an error. Please try again." }]);
    } finally {
      setIsProcessing(false);
    }
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreviewImage(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleCopy = (code, id) => {
    navigator.clipboard.writeText(code);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files[0];
    if (file && file.type.startsWith('image/')) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreviewImage(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div style={{ background: 'var(--bg-primary)', height: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Navbar />
      
      <main className="doubt-solver">
        <div className="solver-header">
          <h1 className="gradient-text" style={{ fontSize: '2.5rem', fontWeight: 800, marginBottom: '8px' }}>AI Doubt Solver</h1>
          <p style={{ color: 'var(--text-secondary)' }}>Instant, step-by-step tutoring for any subject.</p>
        </div>

        <div 
          className="chat-container"
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
        >
          {isDragging && (
            <div className="upload-overlay">
              <Camera size={48} className="gradient-text" style={{ marginBottom: '16px' }} />
              <h2 style={{ fontSize: '1.5rem', fontWeight: 600 }}>Drop image here</h2>
            </div>
          )}

          <div className="chat-history">
            {messages.map(msg => (
              <div key={msg.id} className={`message ${msg.type}`}>
                <div className="message-avatar">
                  {msg.type === 'ai' ? <Sparkles size={18} /> : <User size={18} />}
                </div>
                <div className="message-content">
                  <div className="message-bubble">
                    {msg.image && (
                      <img src={msg.image} alt="User upload" className="message-image" />
                    )}
                    {msg.content}
                  </div>
                  
                  {msg.steps && (
                    <div className="steps-container">
                      {msg.steps.map(step => (
                        <div key={step.step} className="ai-step">
                          <div className="step-num">{step.step}</div>
                          <div className="step-text">{step.text}</div>
                        </div>
                      ))}
                    </div>
                  )}

                  {msg.code && (
                    <div className="ai-code-wrapper">
                      <div className="code-header">
                        <span>Solution Snippet</span>
                        <button onClick={() => handleCopy(msg.code, msg.id)}>
                          {copiedId === msg.id ? <Check size={14} /> : <Clipboard size={14} />}
                        </button>
                      </div>
                      <pre><code>{msg.code}</code></pre>
                    </div>
                  )}
                </div>
              </div>
            ))}
            
            {isProcessing && (
              <div className="message ai">
                <div className="message-avatar"><Sparkles size={18} /></div>
                <div className="message-bubble typing-indicator">
                  <Loader2 size={16} className="animate-spin" />
                  <span>Analyzing problem...</span>
                </div>
              </div>
            )}
            <div ref={chatEndRef} />
          </div>

          <div className="input-area">
            {previewImage && (
              <div className="preview-bar">
                <img src={previewImage} alt="Preview" />
                <button onClick={() => setPreviewImage(null)} className="remove-preview">×</button>
              </div>
            )}
            <div className="input-wrapper">
              <input 
                type="file" 
                ref={fileInputRef} 
                onChange={handleFileChange} 
                accept="image/*" 
                style={{ display: 'none' }} 
              />
              <button 
                className="action-btn-circle" 
                onClick={() => fileInputRef.current.click()}
                title="Upload Image"
              >
                <ImageIcon size={18} />
              </button>
              <input 
                type="text" 
                className="chat-input" 
                placeholder="Ask your question or drop an image..."
                value={input}
                onChange={e => setInput(e.target.value)}
                onKeyPress={e => e.key === 'Enter' && handleSend()}
                disabled={isProcessing}
              />
              <button 
                className={`action-btn-circle ${input.trim() || previewImage ? 'send' : ''}`}
                onClick={() => handleSend()}
                disabled={(!input.trim() && !previewImage) || isProcessing}
              >
                <Send size={16} />
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default DoubtSolver;

