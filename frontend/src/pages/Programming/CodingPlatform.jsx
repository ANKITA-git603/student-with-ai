import React, { useState, useEffect } from 'react';
import Navbar from '../../components/layout/Navbar';
import FloatingAIAssistant from '../../components/ai/FloatingAIAssistant';
import { Play, Terminal, CheckCircle2, Circle, Loader2, Sparkles } from 'lucide-react';
import './CodingPlatform.css';

const CodingPlatform = () => {
  const [challenges, setChallenges] = useState([]);
  const [code, setCode] = useState('function twoSum(nums, target) {\n  // Write your code here\n  \n}');
  const [output, setOutput] = useState('// Terminal Ready\n// Run code to see output');
  const [isRunning, setIsRunning] = useState(false);
  const [outputStatus, setOutputStatus] = useState(''); // 'success' | 'error' | ''
  const [mentorHint, setMentorHint] = useState('For "Two Sum", try using a Hash Map to store values you\'ve seen so far. This reduces the time complexity from O(n²) to O(n).');
  const [isMentoring, setIsMentoring] = useState(false);

  const handleAskMentor = async () => {
    setIsMentoring(true);
    setMentorHint('AI Mentor is reviewing your code logic...');
    try {
      const response = await fetch('/api/coding/mentor', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ code, challengeTitle: 'Two Sum' })
      });
      const data = await response.json();
      if (data.success) {
        setMentorHint(data.hint + ` Complexity: ${data.complexity}.`);
      }
    } catch (err) {
      console.error(err);
      setMentorHint('Failed to connect to AI Coding Mentor.');
    } finally {
      setIsMentoring(false);
    }
  };

  useEffect(() => {
    fetch('/api/coding/challenges')
      .then(res => res.json())
      .then(data => setChallenges(data))
      .catch(err => console.error(err));
  }, []);

  const handleRunCode = async () => {
    setIsRunning(true);
    setOutput('Compiling and executing...');
    setOutputStatus('');

    try {
      const response = await fetch('/api/coding/run', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ code, language: 'javascript' })
      });
      
      const data = await response.json();
      setOutput(data.output);
      setOutputStatus(data.success ? 'success' : 'error');
    } catch (err) {
      setOutput('Failed to execute code. Connection error.');
      setOutputStatus('error');
    } finally {
      setIsRunning(false);
    }
  };

  return (
    <div style={{ height: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Navbar />
      
      <div className="coding-platform">
        
        {/* Left Panel - Challenges & AI Mentor */}
        <aside className="coding-sidebar">
          <div className="sidebar-header">
            DSA Challenges
          </div>
          <div className="challenge-list">
            {challenges.map(c => (
              <div key={c.id} className="challenge-item">
                <div className="challenge-title">{c.title}</div>
                <div className="challenge-meta">
                  <span className={`diff-${c.difficulty.toLowerCase()}`}>{c.difficulty}</span>
                  <span className={`status-icon ${c.status === 'Solved' ? 'solved' : ''}`}>
                    {c.status === 'Solved' ? <CheckCircle2 size={14} /> : <Circle size={14} />}
                    {c.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
          
          <div style={{ marginTop: 'auto', padding: 'var(--spacing-4)', borderTop: '1px solid var(--border-light)' }}>
            <div className="panel" style={{ padding: 'var(--spacing-4)', background: 'rgba(79, 70, 229, 0.1)', borderColor: 'rgba(79, 70, 229, 0.3)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--color-indigo)', fontWeight: '600', marginBottom: '8px' }}>
                <Sparkles size={16} /> AI Coding Mentor
              </div>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '12px', lineHeight: 1.4 }}>
                {mentorHint}
              </p>
              <button 
                className="btn-primary flex-center" 
                style={{ width: '100%', padding: '6px', fontSize: '0.8rem', gap: '6px' }}
                onClick={handleAskMentor}
                disabled={isMentoring}
              >
                {isMentoring ? <Loader2 size={12} className="animate-spin" /> : <Sparkles size={12} />}
                {isMentoring ? 'Reviewing...' : 'Get AI Optimization Hint'}
              </button>
            </div>
          </div>
        </aside>

        {/* Right Panel - IDE */}
        <main className="coding-ide">
          <div className="ide-header">
            <div className="ide-tabs">
              <div className="ide-tab active">solution.js</div>
            </div>
            <div>
              <button 
                className="btn-primary flex-center" 
                style={{ gap: '8px', padding: '6px 16px', fontSize: '0.9rem' }}
                onClick={handleRunCode}
                disabled={isRunning}
              >
                {isRunning ? <Loader2 size={14} className="animate-spin" style={{ animation: 'spin 1s linear infinite' }} /> : <Play size={14} />}
                Run Code
              </button>
            </div>
          </div>
          
          <div className="editor-area">
            <textarea 
              className="mock-editor"
              value={code}
              onChange={(e) => setCode(e.target.value)}
              spellCheck="false"
            />
          </div>

          <div className="terminal-area">
            <div className="terminal-header">
              <span style={{ display: 'flex', alignItems: 'center', gap: '8px' }}><Terminal size={14} /> Console</span>
              <button style={{ color: 'var(--text-muted)' }} onClick={() => setOutput('// Terminal Cleared')}>Clear</button>
            </div>
            <div className={`terminal-output ${outputStatus}`}>
              {output}
            </div>
          </div>
        </main>
      </div>

      <FloatingAIAssistant />
    </div>
  );
};

export default CodingPlatform;
