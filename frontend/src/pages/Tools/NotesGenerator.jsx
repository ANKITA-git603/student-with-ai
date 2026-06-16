import React, { useState } from 'react';
import Navbar from '../../components/layout/Navbar';
import FloatingAIAssistant from '../../components/ai/FloatingAIAssistant';
import { FileText, Upload, Sparkles, Loader2, ArrowRight, ArrowLeft, RotateCcw, BookOpen, Layers } from 'lucide-react';
import './NotesGenerator.css';

const NotesGenerator = () => {
  const [sourceText, setSourceText] = useState('');
  const [topic, setTopic] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [results, setResults] = useState(null);
  
  // Flashcard state
  const [currentCardIndex, setCurrentCardIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);

  const handleGenerate = async () => {
    if (!sourceText.trim() && !topic.trim()) return;
    
    setIsGenerating(true);
    try {
      const res = await fetch('/api/notes/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ sourceText, topic })
      });
      const data = await res.json();
      if (data.success) {
        setResults(data.data);
        setCurrentCardIndex(0);
        setIsFlipped(false);
      }
    } catch (err) {
      console.error("Error generating notes:", err);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleNextCard = () => {
    if (results && currentCardIndex < results.flashcards.length - 1) {
      setIsFlipped(false);
      setTimeout(() => setCurrentCardIndex(prev => prev + 1), 150);
    }
  };

  const handlePrevCard = () => {
    if (results && currentCardIndex > 0) {
      setIsFlipped(false);
      setTimeout(() => setCurrentCardIndex(prev => prev - 1), 150);
    }
  };

  return (
    <>
      <Navbar />
      <div className="notes-generator">
        <div className="container">
          <div className="notes-header">
            <h1 className="notes-title">AI <span className="gradient-text">Notes Generator</span></h1>
            <p className="notes-subtitle">Instantly convert lectures, PDFs, or raw text into smart summaries and interactive flashcards.</p>
          </div>

          <div className="notes-grid">
            {/* Input Section */}
            {!results && (
              <div className="input-panel">
                <div className="upload-zone">
                  <Upload size={48} className="text-indigo-400" />
                  <div>
                    <h3 style={{ fontSize: '1.25rem', marginBottom: '8px' }}>Upload Document (Mock)</h3>
                    <p style={{ color: 'var(--text-secondary)' }}>Drag & drop a PDF, Word, or text file here</p>
                  </div>
                  <button className="btn-secondary" style={{ pointerEvents: 'none' }}>Browse Files</button>
                </div>
                
                <div style={{ margin: 'var(--spacing-6) 0', color: 'var(--text-muted)', fontWeight: 'bold' }}>OR</div>
                
                <div className="text-input-zone">
                  <input 
                    type="text" 
                    placeholder="Enter a topic (e.g., 'Photosynthesis', 'React Hooks')" 
                    style={{ width: '100%', padding: '12px', background: 'rgba(0,0,0,0.2)', border: '1px solid var(--border-medium)', borderRadius: 'var(--radius-lg)', color: 'white', marginBottom: '16px' }}
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                  />
                  <textarea 
                    placeholder="Paste your raw notes or lecture transcript here..."
                    value={sourceText}
                    onChange={(e) => setSourceText(e.target.value)}
                  />
                  <button 
                    className="btn-primary" 
                    style={{ width: '100%', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '8px', padding: '16px', fontSize: '1.1rem' }}
                    onClick={handleGenerate}
                    disabled={isGenerating || (!sourceText.trim() && !topic.trim())}
                  >
                    {isGenerating ? <Loader2 size={24} className="animate-spin" /> : <Sparkles size={24} />}
                    {isGenerating ? 'Generating Smart Notes...' : 'Generate Notes & Flashcards'}
                  </button>
                </div>
              </div>
            )}

            {/* Results Section */}
            {results && (
              <>
                <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: '-16px' }}>
                  <button 
                    className="btn-secondary" 
                    onClick={() => setResults(null)}
                    style={{ display: 'flex', alignItems: 'center', gap: '8px' }}
                  >
                    <RotateCcw size={16} /> Start Over
                  </button>
                </div>
                
                <div className="results-grid">
                  {/* Summary Panel */}
                  <div className="result-panel">
                    <div className="panel-header">
                      <FileText className="text-indigo-400" />
                      Smart Summary
                    </div>
                    <p className="summary-content">{results.summary}</p>
                    
                    <h4 style={{ marginBottom: '16px', color: 'var(--text-primary)' }}>Key Takeaways</h4>
                    <ul className="key-points-list">
                      {results.keyPoints.map((point, idx) => (
                        <li key={idx}>{point}</li>
                      ))}
                    </ul>
                  </div>

                  {/* Flashcards Panel */}
                  <div className="result-panel">
                    <div className="panel-header">
                      <Layers className="text-emerald-400" />
                      Interactive Flashcards
                    </div>
                    
                    {results.flashcards && results.flashcards.length > 0 && (
                      <div>
                        <div className="flashcard-container" onClick={() => setIsFlipped(!isFlipped)}>
                          <div className={`flashcard ${isFlipped ? 'is-flipped' : ''}`}>
                            <div className="flashcard-face flashcard-front">
                              <div className="flashcard-label">Question</div>
                              <div className="flashcard-text">{results.flashcards[currentCardIndex].q}</div>
                              <div style={{ marginTop: 'auto', fontSize: '0.8rem', color: 'var(--text-muted)' }}>Click to reveal answer</div>
                            </div>
                            <div className="flashcard-face flashcard-back">
                              <div className="flashcard-label">Answer</div>
                              <div className="flashcard-text">{results.flashcards[currentCardIndex].a}</div>
                            </div>
                          </div>
                        </div>
                        
                        <div className="flashcard-controls">
                          <button 
                            className="action-btn-circle" 
                            onClick={handlePrevCard}
                            disabled={currentCardIndex === 0}
                          >
                            <ArrowLeft size={20} />
                          </button>
                          <span style={{ color: 'var(--text-secondary)', fontWeight: 500 }}>
                            {currentCardIndex + 1} / {results.flashcards.length}
                          </span>
                          <button 
                            className="action-btn-circle" 
                            onClick={handleNextCard}
                            disabled={currentCardIndex === results.flashcards.length - 1}
                          >
                            <ArrowRight size={20} />
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
        <FloatingAIAssistant />
      </div>
    </>
  );
};

export default NotesGenerator;
