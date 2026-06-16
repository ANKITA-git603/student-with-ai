import React, { useState, useEffect } from 'react';
import Navbar from '../../components/layout/Navbar';
import FloatingAIAssistant from '../../components/ai/FloatingAIAssistant';
import { Play, Pause, RotateCcw, Music, Calendar, Headphones, Settings, SkipForward, SkipBack } from 'lucide-react';
import './ProductivityHub.css';

const ProductivityHub = () => {
  const [mode, setMode] = useState('pomodoro'); // pomodoro, shortBreak, longBreak
  const [timeLeft, setTimeLeft] = useState(25 * 60);
  const [isActive, setIsActive] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);

  // Timer logic
  useEffect(() => {
    let interval = null;
    if (isActive && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft((timeLeft) => timeLeft - 1);
      }, 1000);
    } else if (timeLeft === 0) {
      setIsActive(false);
      // Play a sound or notification here
    }
    return () => clearInterval(interval);
  }, [isActive, timeLeft]);

  const toggleTimer = () => {
    setIsActive(!isActive);
  };

  const resetTimer = () => {
    setIsActive(false);
    if (mode === 'pomodoro') setTimeLeft(25 * 60);
    if (mode === 'shortBreak') setTimeLeft(5 * 60);
    if (mode === 'longBreak') setTimeLeft(15 * 60);
  };

  const changeMode = (newMode) => {
    setMode(newMode);
    setIsActive(false);
    if (newMode === 'pomodoro') setTimeLeft(25 * 60);
    if (newMode === 'shortBreak') setTimeLeft(5 * 60);
    if (newMode === 'longBreak') setTimeLeft(15 * 60);
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <>
      <Navbar />
      <div className="focus-hub">
        <div className="container focus-container">
          <div className="focus-header">
            <h1 className="focus-title">Deep Focus Hub</h1>
            <p className="focus-subtitle">Eliminate distractions. Maximize your productivity.</p>
          </div>

          <div className="focus-grid">
            {/* Main Timer Panel */}
            <div className="timer-panel">
              <div className="timer-tabs">
                <button 
                  className={`timer-tab ${mode === 'pomodoro' ? 'active' : ''}`}
                  onClick={() => changeMode('pomodoro')}
                >
                  Pomodoro
                </button>
                <button 
                  className={`timer-tab ${mode === 'shortBreak' ? 'active' : ''}`}
                  onClick={() => changeMode('shortBreak')}
                >
                  Short Break
                </button>
                <button 
                  className={`timer-tab ${mode === 'longBreak' ? 'active' : ''}`}
                  onClick={() => changeMode('longBreak')}
                >
                  Long Break
                </button>
              </div>

              <div className="timer-display">
                {formatTime(timeLeft)}
              </div>

              <div className="timer-controls">
                <button className="control-btn play" onClick={toggleTimer}>
                  {isActive ? <Pause size={28} /> : <Play size={28} style={{ marginLeft: '4px' }} />}
                </button>
                <button className="control-btn reset" onClick={resetTimer}>
                  <RotateCcw size={24} />
                </button>
              </div>
            </div>

            {/* Side Panel Widgets */}
            <div className="side-panel">
              {/* Lofi Music Widget (Mock) */}
              <div className="music-widget">
                <div className="widget-header">
                  <Headphones size={20} className="text-indigo-400" />
                  <span>Focus Music</span>
                </div>
                <div className="music-player">
                  <div className="music-info">
                    <div className="album-art">
                      <Music size={24} color="white" />
                    </div>
                    <div className="track-details">
                      <h4>Lofi Study Beats</h4>
                      <p>Chillhop Music</p>
                    </div>
                  </div>
                  <div className="music-controls">
                    <button className="music-btn"><SkipBack size={20} /></button>
                    <button className="music-btn" onClick={() => setIsPlaying(!isPlaying)}>
                      {isPlaying ? <Pause size={24} /> : <Play size={24} />}
                    </button>
                    <button className="music-btn"><SkipForward size={20} /></button>
                  </div>
                </div>
              </div>

              {/* Exam Countdown Widget */}
              <div className="exam-widget">
                <div className="widget-header">
                  <Calendar size={20} className="text-emerald-400" />
                  <span>Upcoming Exams</span>
                </div>
                <div className="exam-list">
                  <div className="exam-item urgent">
                    <div>
                      <div className="exam-name">Data Structures Final</div>
                      <div className="exam-date">Nov 15, 2026</div>
                    </div>
                    <div className="exam-countdown">3 Days</div>
                  </div>
                  <div className="exam-item">
                    <div>
                      <div className="exam-name">System Design Mock</div>
                      <div className="exam-date">Nov 22, 2026</div>
                    </div>
                    <div className="exam-countdown">10 Days</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <FloatingAIAssistant />
      </div>
    </>
  );
};

export default ProductivityHub;
