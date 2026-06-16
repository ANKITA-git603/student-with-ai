import React, { useState, useEffect } from 'react';
import Navbar from '../../components/layout/Navbar';
import FloatingAIAssistant from '../../components/ai/FloatingAIAssistant';
import { LineChart, Clock, Calendar, Sparkles, BookOpen, CreditCard, ChevronRight, Loader2, ArrowUpRight } from 'lucide-react';
import './ParentDashboard.css';

const ParentDashboard = () => {
  const [dashboardData, setDashboardData] = useState(null);
  const [insights, setInsights] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isPaid, setIsPaid] = useState(false);
  const [isPaying, setIsPaying] = useState(false);

  const handlePayTuition = async () => {
    setIsPaying(true);
    setTimeout(() => {
      setIsPaid(true);
      setIsPaying(false);
      alert("💳 Secure Transaction Successful! $1,250 tuition fees processed successfully.");
    }, 1500);
  };

  useEffect(() => {
    // Fetch dashboard overview
    fetch('/api/parents/dashboard')
      .then(res => res.json())
      .then(data => {
        if (data.success) setDashboardData(data.data);
      })
      .catch(err => console.error(err));

    // Fetch AI insights
    fetch('/api/parents/insights')
      .then(res => res.json())
      .then(data => {
        if (data.success) {
          setInsights(data.data);
          setLoading(false);
        }
      })
      .catch(err => console.error(err));
  }, []);

  if (loading || !dashboardData) {
    return (
      <div style={{ background: 'var(--bg-primary)', height: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <Loader2 className="animate-spin text-indigo-500" size={48} />
      </div>
    );
  }

  return (
    <>
      <Navbar />
      <div className="parent-dashboard">
        <div className="container">
          <div className="parent-header">
            <div>
              <h1 className="parent-title">Parent <span className="gradient-text">Portal</span></h1>
              <p className="parent-subtitle">Monitor academic progress, view AI insights, and manage tuition.</p>
            </div>
            <div className="child-selector">
              <div className="child-avatar">AX</div>
              <span style={{ fontWeight: 500 }}>{dashboardData.studentName}</span>
              <ChevronRight size={16} className="text-muted" />
            </div>
          </div>

          <div className="metrics-grid">
            <div className="metric-card">
              <div className="metric-label"><LineChart size={18} className="text-indigo-400" /> Current GPA</div>
              <div className="metric-value">{dashboardData.gpa.toFixed(1)}</div>
              <div className="metric-trend trend-up"><ArrowUpRight size={14} style={{ display: 'inline' }} /> +0.2 from last term</div>
            </div>
            <div className="metric-card">
              <div className="metric-label"><Clock size={18} className="text-emerald-400" /> Attendance</div>
              <div className="metric-value">{dashboardData.attendance}%</div>
              <div className="metric-trend text-muted">Consistent tracking</div>
            </div>
            <div className="metric-card">
              <div className="metric-label"><BookOpen size={18} className="text-purple-400" /> Study Hours</div>
              <div className="metric-value">{dashboardData.totalHoursStudied}h</div>
              <div className="metric-trend trend-up"><ArrowUpRight size={14} style={{ display: 'inline' }} /> Top 15% of class</div>
            </div>
          </div>

          <div className="parent-grid">
            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-6)' }}>
              {/* AI Insights Panel */}
              <div className="dashboard-panel ai-insights-panel">
                <div className="panel-header">
                  <Sparkles className="text-emerald-400" />
                  EduVerse AI Insights
                </div>
                {insights ? (
                  <>
                    <div className="insight-summary">
                      {insights.summary}
                    </div>
                    <h4 style={{ marginBottom: '16px', color: 'var(--text-primary)' }}>Actionable Recommendations</h4>
                    <ul className="recommendations-list">
                      {insights.recommendations.map((rec, idx) => (
                        <li key={idx}>
                          <Sparkles size={16} className="text-emerald-400" style={{ flexShrink: 0, marginTop: '2px' }} />
                          <span style={{ color: 'var(--text-secondary)' }}>{rec}</span>
                        </li>
                      ))}
                    </ul>
                  </>
                ) : (
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--text-secondary)' }}>
                    <Loader2 size={16} className="animate-spin" /> Analyzing student data...
                  </div>
                )}
              </div>

              {/* Recent Grades */}
              <div className="dashboard-panel">
                <div className="panel-header">
                  <BookOpen className="text-indigo-400" />
                  Recent Academic Performance
                </div>
                <div>
                  {dashboardData.recentGrades.map((grade, idx) => (
                    <div key={idx} className="list-item">
                      <div>
                        <div className="item-main">{grade.subject}</div>
                        <div className="item-sub">Score: {grade.score}/100</div>
                      </div>
                      <div className="grade-badge">{grade.grade}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-6)' }}>
              {/* Upcoming Deadlines */}
              <div className="dashboard-panel">
                <div className="panel-header">
                  <Calendar className="text-orange-400" />
                  Upcoming Deadlines
                </div>
                <div>
                  {dashboardData.upcomingDeadlines.map((task, idx) => (
                    <div key={idx} className="list-item">
                      <div>
                        <div className="item-main">{task.task}</div>
                        <div className={`date-badge ${task.urgent ? 'urgent-badge' : ''}`} style={{ marginTop: '4px', display: 'inline-block' }}>
                          {task.date}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Financials / Tuition */}
              <div className="dashboard-panel">
                <div className="panel-header">
                  <CreditCard className="text-purple-400" />
                  Financials
                </div>
                <div className="financials-summary">
                  <div>
                    <div className="item-main">Next Payment Due</div>
                    <div className="item-sub">{isPaid ? 'No Payments Pending' : 'Nov 30, 2026'}</div>
                  </div>
                  <div className="due-amount">{isPaid ? '$0' : '$1,250'}</div>
                </div>
                <button 
                  className="btn-primary" 
                  style={{ width: '100%', padding: '12px', display: 'flex', justifyContent: 'center', gap: '8px' }}
                  onClick={handlePayTuition}
                  disabled={isPaid || isPaying}
                >
                  {isPaying ? (
                    <Loader2 size={18} className="animate-spin" />
                  ) : (
                    <CreditCard size={18} />
                  )}
                  {isPaying ? 'Processing...' : isPaid ? 'Tuition Settled' : 'Pay Tuition'}
                </button>
                <div style={{ marginTop: '16px', fontSize: '0.85rem', color: 'var(--text-muted)', textAlign: 'center' }}>
                  <span className="text-emerald-400">✓</span> EduVerse Pro Subscription Active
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

export default ParentDashboard;
