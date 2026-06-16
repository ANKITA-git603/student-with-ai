import React, { useState, useEffect, useRef } from 'react';
import Navbar from '../../components/layout/Navbar';
import FloatingAIAssistant from '../../components/ai/FloatingAIAssistant';
import { Mic, MicOff, Send, Loader2, Sparkles, UserCheck, Code, Briefcase, Award, CheckCircle2, TrendingUp, Zap } from 'lucide-react';
import './InterviewAssistant.css';

const InterviewAssistant = () => {
  const [interviewType, setInterviewType] = useState('technical');
  const [questions, setQuestions] = useState([]);
  const [currentQIndex, setCurrentQIndex] = useState(0);
  const [response, setResponse] = useState('');
  const [isRecording, setIsRecording] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [feedback, setFeedback] = useState(null);
  const [sessionResults, setSessionResults] = useState([]);
  const [isComplete, setIsComplete] = useState(false);

  const recognitionRef = useRef(null);

  // Initialize Speech Recognition
  useEffect(() => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (SpeechRecognition) {
      recognitionRef.current = new SpeechRecognition();
      recognitionRef.current.continuous = true;
      recognitionRef.current.interimResults = true;

      recognitionRef.current.onresult = (event) => {
        let interimTranscript = '';
        for (let i = event.resultIndex; i < event.results.length; ++i) {
          if (event.results[i].isFinal) {
            setResponse(prev => prev + event.results[i][0].transcript + ' ');
          } else {
            interimTranscript += event.results[i][0].transcript;
          }
        }
      };

      recognitionRef.current.onend = () => {
        setIsRecording(false);
      };
    }
  }, []);

  // Fetch questions when type changes
  useEffect(() => {
    fetch(`/api/interview/questions?type=${interviewType}`)
      .then(res => res.json())
      .then(data => {
        setQuestions(data.questions || []);
        setCurrentQIndex(0);
        setResponse('');
        setFeedback(null);
        setSessionResults([]);
        setIsComplete(false);
      })
      .catch(err => console.error("Error fetching questions:", err));
  }, [interviewType]);

  const handleRecord = () => {
    if (isRecording) {
      recognitionRef.current?.stop();
    } else {
      if (!recognitionRef.current) {
        alert("Speech Recognition not supported in this browser.");
        return;
      }
      recognitionRef.current.start();
      setIsRecording(true);
    }
  };

  const handleSubmit = async () => {
    if (!response.trim()) return;
    
    setIsSubmitting(true);
    try {
      const res = await fetch('/api/interview/evaluate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          question: questions[currentQIndex],
          response,
          type: interviewType
        })
      });
      const data = await res.json();
      if (data.success) {
        const evaluation = data.data;
        setFeedback(evaluation);
        setSessionResults(prev => [...prev, { question: questions[currentQIndex], ...evaluation }]);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleNextQuestion = () => {
    if (currentQIndex < questions.length - 1) {
      setCurrentQIndex(prev => prev + 1);
      setResponse('');
      setFeedback(null);
    } else {
      setIsComplete(true);
    }
  };

  const averageSessionScore = sessionResults.length > 0 
    ? Math.round(sessionResults.reduce((acc, curr) => acc + curr.score, 0) / sessionResults.length)
    : 0;

  return (
    <>
      <Navbar />
      <div className="interview-assistant">
        <div className="container">
          <div className="interview-header">
            <h1 className="interview-title">AI Interview <span className="gradient-text">Assistant</span></h1>
            <p className="interview-subtitle">Practice real-world questions and get instant AI feedback to ace your next round.</p>
          </div>

          <div className="interview-grid">
            {/* Setup Sidebar */}
            <div className="setup-panel">
              <div className="setup-section">
                <h3>Select Interview Type</h3>
                <button 
                  className={`type-btn ${interviewType === 'technical' ? 'active' : ''}`}
                  onClick={() => setInterviewType('technical')}
                  disabled={isComplete}
                >
                  <Code size={18} /> Technical
                </button>
                <button 
                  className={`type-btn ${interviewType === 'hr' ? 'active' : ''}`}
                  onClick={() => setInterviewType('hr')}
                  disabled={isComplete}
                >
                  <Briefcase size={18} /> HR / Behavioral
                </button>
                <button 
                  className={`type-btn ${interviewType === 'general' ? 'active' : ''}`}
                  onClick={() => setInterviewType('general')}
                  disabled={isComplete}
                >
                  <UserCheck size={18} /> General Intro
                </button>
              </div>

              <div className="setup-section" style={{ marginTop: 'auto' }}>
                <div className="ai-status">
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
                    <Sparkles size={16} className="text-emerald-400" />
                    <span style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>AI Interviewer Active</span>
                  </div>
                  <div style={{ height: '4px', background: 'var(--border-light)', borderRadius: '2px', overflow: 'hidden' }}>
                    <div style={{ height: '100%', width: '100%', background: 'var(--color-emerald)', animation: 'pulse-slow 2s infinite' }}></div>
                  </div>
                </div>
              </div>
            </div>

            {/* Main Arena */}
            <div className="interview-arena">
              {isComplete ? (
                /* Session Complete Report */
                <div className="report-card">
                  <div className="report-header">
                    <CheckCircle2 size={48} className="text-emerald-500" />
                    <h2 style={{ fontSize: '2rem', fontWeight: 800 }}>Interview Complete!</h2>
                  </div>
                  
                  <div className="report-summary">
                    <div className="summary-stat">
                      <div className="stat-label">Overall Performance</div>
                      <div className="stat-value gradient-text">{averageSessionScore}%</div>
                    </div>
                    <div className="summary-stat">
                      <div className="stat-label">Questions Answered</div>
                      <div className="stat-value">{sessionResults.length}</div>
                    </div>
                  </div>

                  <div className="report-breakdown">
                    <h3>Performance Breakdown</h3>
                    {sessionResults.map((res, i) => (
                      <div key={i} className="breakdown-item">
                        <div style={{ fontWeight: 600, marginBottom: '4px' }}>Q{i+1}: {res.question}</div>
                        <div style={{ display: 'flex', gap: '16px', fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                          <span>Score: {res.score}</span>
                          <span>Confidence: {res.metrics.confidence}</span>
                          <span>Clarity: {res.metrics.clarity}</span>
                        </div>
                      </div>
                    ))}
                  </div>

                  <button className="btn-primary" style={{ marginTop: '24px' }} onClick={() => window.location.reload()}>
                    Practice Again
                  </button>
                </div>
              ) : (
                <>
                  {/* Question Panel */}
                  <div className="interviewer-panel">
                    <div className="interviewer-avatar">
                      <Sparkles size={32} className="gradient-text" />
                    </div>
                    <div className="question-content">
                      <div className="question-label">
                        Question {currentQIndex + 1} of {questions.length}
                      </div>
                      <h2 className="question-text">
                        {questions.length > 0 ? questions[currentQIndex] : "Loading..."}
                      </h2>
                    </div>
                  </div>

                  {/* Response Panel (Only show if feedback is not present) */}
                  {!feedback ? (
                    <div className="response-panel">
                      <div style={{ position: 'relative' }}>
                        <textarea 
                          className="response-textarea"
                          placeholder="Type your response here, or click the microphone to speak..."
                          value={response}
                          onChange={(e) => setResponse(e.target.value)}
                          disabled={isSubmitting}
                        />
                        {isRecording && (
                          <div className="voice-waves">
                            <div className="wave"></div>
                            <div className="wave"></div>
                            <div className="wave"></div>
                          </div>
                        )}
                      </div>
                      <div className="action-bar">
                        <button 
                          className={`mic-btn ${isRecording ? 'recording' : ''}`}
                          onClick={handleRecord}
                        >
                          {isRecording ? <MicOff size={18} /> : <Mic size={18} />}
                          {isRecording ? 'Stop Recording' : 'Voice Answer'}
                        </button>
                        
                        <button 
                          className="btn-primary" 
                          onClick={handleSubmit}
                          disabled={!response.trim() || isSubmitting}
                          style={{ display: 'flex', alignItems: 'center', gap: '8px' }}
                        >
                          {isSubmitting ? <Loader2 size={18} className="animate-spin" /> : <Send size={18} />}
                          {isSubmitting ? 'Evaluating...' : 'Submit Answer'}
                        </button>
                      </div>
                    </div>
                  ) : (
                    /* Feedback Panel */
                    <div className="feedback-panel">
                      <div style={{ display: 'flex', alignItems: 'center', gap: '32px', marginBottom: '32px' }}>
                        <div className="score-circle">
                          {feedback.score}
                        </div>
                        <div style={{ flex: 1 }}>
                          <h3 style={{ fontSize: '1.5rem', marginBottom: '8px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                            <Award className="text-emerald-500" /> AI Feedback
                          </h3>
                          <p style={{ color: 'var(--text-secondary)' }}>{feedback.feedback}</p>
                        </div>
                      </div>

                      <div className="metrics-grid">
                        <div className="metric-item">
                          <div className="metric-header">
                            <Zap size={16} className="text-amber-400" /> Confidence
                          </div>
                          <div className="metric-bar-bg"><div className="metric-bar-fill" style={{ width: `${feedback.metrics.confidence}%` }}></div></div>
                        </div>
                        <div className="metric-item">
                          <div className="metric-header">
                            <TrendingUp size={16} className="text-indigo-400" /> Clarity
                          </div>
                          <div className="metric-bar-bg"><div className="metric-bar-fill" style={{ width: `${feedback.metrics.clarity}%` }}></div></div>
                        </div>
                      </div>

                      <div className="feedback-grid">
                        <div>
                          <h4 style={{ marginBottom: '12px', color: 'var(--text-primary)' }}>Strengths</h4>
                          <ul className="feedback-list strengths">
                            {feedback.strengths.map((s, i) => <li key={i}>{s}</li>)}
                          </ul>
                        </div>
                        <div>
                          <h4 style={{ marginBottom: '12px', color: 'var(--text-primary)' }}>Areas to Improve</h4>
                          <ul className="feedback-list improvements">
                            {feedback.improvements.map((imp, i) => <li key={i}>{imp}</li>)}
                          </ul>
                        </div>
                      </div>

                      <div style={{ marginTop: '32px', textAlign: 'right' }}>
                        <button className="btn-secondary" onClick={handleNextQuestion}>
                          {currentQIndex === questions.length - 1 ? 'Finish Session' : 'Next Question'}
                        </button>
                      </div>
                    </div>
                  )}
                </>
              )}
            </div>
          </div>
        </div>
        <FloatingAIAssistant />
      </div>
    </>
  );
};

export default InterviewAssistant;

