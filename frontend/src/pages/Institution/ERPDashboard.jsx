import React, { useState, useEffect } from 'react';
import Navbar from '../../components/layout/Navbar';
import FloatingAIAssistant from '../../components/ai/FloatingAIAssistant';
import { Building2, Users, DollarSign, TrendingUp, Sparkles, Loader2, AlertCircle } from 'lucide-react';
import './ERPDashboard.css';

const ERPDashboard = () => {
  const [overview, setOverview] = useState(null);
  const [batches, setBatches] = useState([]);
  const [loading, setLoading] = useState(true);
  const [sending, setSending] = useState(false);

  const handleSendReminders = async () => {
    setSending(true);
    try {
      const response = await fetch('/api/erp/reminders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' }
      });
      const data = await response.json();
      if (data.success) {
        alert(data.message);
      }
    } catch (err) {
      console.error(err);
      alert("Failed to send reminders.");
    } finally {
      setSending(false);
    }
  };

  useEffect(() => {
    const fetchERPData = async () => {
      try {
        const [overviewRes, batchesRes] = await Promise.all([
          fetch('/api/erp/overview'),
          fetch('/api/erp/batches')
        ]);
        
        setOverview(await overviewRes.json());
        setBatches(await batchesRes.json());
      } catch (err) {
        console.error("Failed to load ERP data", err);
      } finally {
        setLoading(false);
      }
    };

    fetchERPData();
  }, []);

  const getStatusClass = (status) => {
    switch (status) {
      case 'On Track': return 'status-success';
      case 'Warning': return 'status-warning';
      case 'Needs Attention': return 'status-danger';
      default: return '';
    }
  };

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg-primary)' }}>
      <Navbar />
      
      <main className="container erp-dashboard">
        <div className="erp-header">
          <div>
            <h1 className="erp-title">Institution Command Center</h1>
            <p className="erp-subtitle">Real-time overview of your school's performance.</p>
          </div>
          <button className="btn-primary" style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
            <Building2 size={18} /> Manage Campus
          </button>
        </div>

        {loading ? (
          <div className="flex-center" style={{ height: '400px' }}>
            <Loader2 className="animate-spin gradient-text" size={40} />
          </div>
        ) : (
          <>
            {/* Top Metrics Row */}
            <div className="metrics-row">
              <div className="metric-card">
                <div className="metric-title flex-between">Total Revenue <DollarSign size={16} /></div>
                <div className="metric-value">{overview.revenue}</div>
                <div className="metric-trend trend-up"><TrendingUp size={14} /> {overview.revenueGrowth} vs last month</div>
              </div>
              <div className="metric-card">
                <div className="metric-title flex-between">Active Students <Users size={16} /></div>
                <div className="metric-value">{overview.activeStudents}</div>
                <div className="metric-trend trend-up"><TrendingUp size={14} /> {overview.studentGrowth} vs last month</div>
              </div>
              <div className="metric-card">
                <div className="metric-title flex-between">Avg Attendance <Building2 size={16} /></div>
                <div className="metric-value">{overview.averageAttendance}</div>
                <div style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>Stable across all batches</div>
              </div>
              <div className="metric-card" style={{ borderColor: 'rgba(236, 72, 153, 0.3)' }}>
                <div className="metric-title flex-between" style={{ color: 'var(--color-pink)' }}>Pending Fees <AlertCircle size={16} /></div>
                <div className="metric-value">{overview.pendingFees}</div>
                <button 
                  className="btn-primary" 
                  style={{ padding: '4px 12px', fontSize: '0.8rem', width: '100%' }}
                  onClick={handleSendReminders}
                  disabled={sending}
                >
                  {sending ? 'Sending...' : 'Send Auto-Reminders'}
                </button>
              </div>
            </div>

            <div className="main-grid">
              {/* Batch Management Table */}
              <div className="erp-panel">
                <h2 className="panel-title">Active Batches & Classes</h2>
                <table className="data-table">
                  <thead>
                    <tr>
                      <th>Batch ID</th>
                      <th>Course Name</th>
                      <th>Faculty</th>
                      <th>Students</th>
                      <th>AI Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {batches.map(batch => (
                      <tr key={batch.id}>
                        <td style={{ fontWeight: 600 }}>{batch.id}</td>
                        <td>{batch.name}</td>
                        <td style={{ color: 'var(--text-secondary)' }}>{batch.faculty}</td>
                        <td>{batch.students}</td>
                        <td><span className={`status-badge ${getStatusClass(batch.status)}`}>{batch.status}</span></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* AI Insights Panel */}
              <div className="erp-panel">
                <h2 className="panel-title"><Sparkles size={20} className="gradient-text" /> AI Institutional Insights</h2>
                <p style={{ color: 'var(--text-secondary)', marginBottom: 'var(--spacing-4)', fontSize: '0.9rem' }}>
                  EduVerse AI is constantly analyzing your institution's data to find optimizations.
                </p>
                
                <div className="ai-insights-list">
                  {overview.aiInsights.map(insight => (
                    <div key={insight.id} className={`ai-insight-item ${insight.type}`}>
                      <div>{insight.type === 'warning' ? <AlertCircle size={18} color="var(--color-orange)" /> : <Sparkles size={18} color="var(--color-emerald)" />}</div>
                      <div style={{ fontSize: '0.9rem', lineHeight: 1.5, color: 'var(--text-secondary)' }}>
                        {insight.message}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </>
        )}
      </main>

      <FloatingAIAssistant />
    </div>
  );
};

export default ERPDashboard;
