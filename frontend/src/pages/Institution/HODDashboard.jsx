import React, { useState, useEffect } from 'react';
import Navbar from '../../components/layout/Navbar';
import FloatingAIAssistant from '../../components/ai/FloatingAIAssistant';
import { 
  Building2, Users, BookOpen, GraduationCap, BarChart3, TrendingUp, 
  AlertTriangle, Check, RefreshCw, Mail, Calendar, DollarSign, Loader2 
} from 'lucide-react';
import './HODDashboard.css';

const HODDashboard = () => {
  const [overview, setOverview] = useState(null);
  const [teachers, setTeachers] = useState([]);
  const [analytics, setAnalytics] = useState(null);
  const [resources, setResources] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeSubTab, setActiveSubTab] = useState('dept'); // 'dept', 'teachers', 'students', 'resources', 'audit'
  const [auditLogs, setAuditLogs] = useState([]);
  const [notification, setNotification] = useState(null);

  const showToast = (message) => {
    setNotification(message);
    setTimeout(() => setNotification(null), 4000);
  };

  const loadHODData = () => {
    setLoading(true);
    const token = localStorage.getItem('eduverse_token');
    Promise.all([
      fetch('/api/hod/overview').then(res => res.json()),
      fetch('/api/hod/teachers').then(res => res.json()),
      fetch('/api/hod/student-analytics').then(res => res.json()),
      fetch('/api/hod/resources').then(res => res.json()),
      fetch('/api/audit/logs', {
        headers: { 'Authorization': `Bearer ${token}` }
      }).then(res => res.json()).catch(() => ({ success: false, data: [] }))
    ])
      .then(([overviewRes, teachersRes, analyticsRes, resourcesRes, auditRes]) => {
        if (overviewRes.success) setOverview(overviewRes.data);
        if (teachersRes.success) setTeachers(teachersRes.data);
        if (analyticsRes.success) setAnalytics(analyticsRes.data);
        if (resourcesRes.success) setResources(resourcesRes.data);
        if (auditRes && auditRes.success) setAuditLogs(auditRes.data);
        setLoading(false);
      })
      .catch(err => {
        console.error("Error loading HOD parameters:", err);
        setLoading(false);
      });
  };

  useEffect(() => {
    loadHODData();
  }, []);

  const handleAuditTeacher = (teacherName) => {
    showToast(`📝 Audited academic syllabus compliance log for ${teacherName}. Status: 100% Compliant.`);
  };

  if (loading || !overview) {
    return (
      <div style={{ background: 'var(--bg-primary)', height: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <Loader2 className="animate-spin text-indigo-500" size={48} />
      </div>
    );
  }

  return (
    <>
      <Navbar />

      {notification && (
        <div style={{
          position: 'fixed',
          bottom: '24px',
          right: '24px',
          padding: '16px 24px',
          borderRadius: '12px',
          background: 'rgba(79, 70, 229, 0.95)',
          color: 'white',
          boxShadow: '0 12px 32px rgba(0,0,0,0.3)',
          zIndex: 9999,
          fontWeight: 600
        }}>
          {notification}
        </div>
      )}

      <div className="hod-dashboard" style={{ background: 'var(--bg-primary)', paddingBottom: '80px', minHeight: '100vh' }}>
        <div className="container" style={{ marginTop: '40px' }}>
          
          {/* Header */}
          <div className="hod-header flex-between" style={{ marginBottom: '20px' }}>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px' }}>
                <span className="badge-hod"><Building2 size={12} /> HOD ADMINISTRATION CENTER</span>
              </div>
              <h1 className="gradient-text" style={{ fontSize: '2.5rem', fontWeight: 800, margin: 0 }}>
                {overview.departmentName}
              </h1>
              <p style={{ color: 'var(--text-secondary)', marginTop: '4px' }}>
                Audit faculty loads, allocate curriculum textbooks, and manage student performance parameters.
              </p>
            </div>
            <button className="btn-secondary flex-center" style={{ gap: '6px' }} onClick={loadHODData}>
              <RefreshCw size={16} /> Sync Console
            </button>
          </div>

          {/* HOD Tabs */}
          <div style={{ display: 'flex', gap: '12px', marginBottom: '30px', borderBottom: '1px solid var(--border-light)', paddingBottom: '12px' }}>
            <button 
              className={activeSubTab === 'dept' ? "btn-primary" : "btn-secondary"} 
              onClick={() => setActiveSubTab('dept')}
              style={{ padding: '10px 18px', cursor: 'pointer' }}
            >
              Overview & Reports
            </button>
            <button 
              className={activeSubTab === 'teachers' ? "btn-primary" : "btn-secondary"} 
              onClick={() => setActiveSubTab('teachers')}
              style={{ padding: '10px 18px', cursor: 'pointer' }}
            >
              Teacher Monitoring ({teachers.length})
            </button>
            <button 
              className={activeSubTab === 'students' ? "btn-primary" : "btn-secondary"} 
              onClick={() => setActiveSubTab('students')}
              style={{ padding: '10px 18px', cursor: 'pointer' }}
            >
              Student Risk Analytics
            </button>
            <button 
              className={activeSubTab === 'resources' ? "btn-primary" : "btn-secondary"} 
              onClick={() => setActiveSubTab('resources')}
              style={{ padding: '10px 18px', cursor: 'pointer' }}
            >
              Resource Allocation
            </button>
            <button 
              className={activeSubTab === 'audit' ? "btn-primary" : "btn-secondary"} 
              onClick={() => setActiveSubTab('audit')}
              style={{ padding: '10px 18px', cursor: 'pointer' }}
            >
              Security Audit Logs
            </button>
          </div>

          {/* HOD Main Analytics Row */}
          <div className="hod-metrics-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '20px', marginBottom: '30px' }}>
            <div className="glass-card metric-item-box">
              <div className="metric-box-icon" style={{ background: 'rgba(79, 70, 229, 0.1)', color: 'var(--color-indigo)' }}>
                <Users size={18} />
              </div>
              <div>
                <div className="metric-box-label">Department Students</div>
                <div className="metric-box-value">{overview.studentsCount} students</div>
              </div>
            </div>
            
            <div className="glass-card metric-item-box">
              <div className="metric-box-icon" style={{ background: 'rgba(6, 182, 212, 0.1)', color: 'var(--color-cyan)' }}>
                <GraduationCap size={18} />
              </div>
              <div>
                <div className="metric-box-label">Faculty Staff count</div>
                <div className="metric-box-value">{overview.teachersCount} instructors</div>
              </div>
            </div>

            <div className="glass-card metric-item-box">
              <div className="metric-box-icon" style={{ background: 'rgba(16, 185, 129, 0.1)', color: 'var(--color-emerald)' }}>
                <TrendingUp size={18} />
              </div>
              <div>
                <div className="metric-box-label font-bold">Average Passing Rate</div>
                <div className="metric-box-value text-emerald-400">{overview.passingRate}</div>
              </div>
            </div>

            <div className="glass-card metric-item-box">
              <div className="metric-box-icon" style={{ background: 'rgba(236, 72, 153, 0.1)', color: 'var(--color-pink)' }}>
                <DollarSign size={18} />
              </div>
              <div>
                <div className="metric-box-label">Resources Budget</div>
                <div className="metric-box-value">{overview.budgetAllocated}</div>
              </div>
            </div>
          </div>

          {/* TAB CONTENT: DEPT OVERVIEW */}
          {activeSubTab === 'dept' && (
            <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '24px' }}>
              
              {/* SVG GPA Chart */}
              <div className="glass-card content-panel">
                <h3 className="panel-subtitle" style={{ display: 'flex', gap: '6px', alignItems: 'center', margin: '0 0 20px 0' }}>
                  <BarChart3 size={18} color="var(--color-indigo)" /> Academic GPA Term Analysis
                </h3>
                
                <div style={{ padding: '10px 0' }}>
                  <svg viewBox="0 0 600 200" style={{ width: '100%', background: 'rgba(0,0,0,0.1)', borderRadius: '8px' }}>
                    {/* Grid lines */}
                    <line x1="40" y1="20" x2="560" y2="20" stroke="rgba(255,255,255,0.05)" />
                    <line x1="40" y1="90" x2="560" y2="90" stroke="rgba(255,255,255,0.05)" />
                    <line x1="40" y1="160" x2="560" y2="160" stroke="rgba(255,255,255,0.1)" />

                    {/* Chart Bars */}
                    {overview.gpaTrends.map((t, idx) => {
                      const barHeight = t.gpa * 15;
                      const xCoord = (idx * 100) + 70;
                      const yCoord = 160 - barHeight;
                      return (
                        <g key={idx}>
                          <rect 
                            x={xCoord - 20} 
                            y={yCoord} 
                            width="40" 
                            height={barHeight} 
                            fill="url(#indigoGrad)" 
                            rx="4"
                          />
                          <text x={xCoord} y={yCoord - 8} fontSize="10" fill="white" textAnchor="middle">{t.gpa}</text>
                          <text x={xCoord} y="178" fontSize="11" fill="var(--text-secondary)" textAnchor="middle">{t.term}</text>
                        </g>
                      );
                    })}

                    <defs>
                      <linearGradient id="indigoGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="var(--color-deep-purple)" />
                        <stop offset="100%" stopColor="var(--color-indigo)" stopOpacity="0.4" />
                      </linearGradient>
                    </defs>
                  </svg>
                </div>
              </div>

              {/* AI HOD Audit Assistant */}
              <div className="glass-card content-panel" style={{ background: 'linear-gradient(135deg, rgba(79, 70, 229, 0.08), rgba(0,0,0,0.2))' }}>
                <h3 className="panel-subtitle" style={{ display: 'flex', gap: '6px', alignItems: 'center', margin: '0 0 10px 0' }}>
                  <Sparkles size={18} className="gradient-text" /> AI Curriculum Audit
                </h3>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', lineHeight: 1.5, marginBottom: '16px' }}>
                  CS batch 'Class 11 Python' requires textbook mapping. AI suggests recommending 'Python Crash Course' to align with Q2 targets.
                </p>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  <div style={{ background: 'rgba(255,255,255,0.02)', padding: '10px', borderRadius: '8px', fontSize: '0.8rem' }}>
                    <strong>Audit Status:</strong> 92% complete
                  </div>
                  <div style={{ background: 'rgba(255,255,255,0.02)', padding: '10px', borderRadius: '8px', fontSize: '0.8rem' }}>
                    <strong>Pending Reviews:</strong> 2 teacher registries
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB CONTENT: TEACHER MONITORING */}
          {activeSubTab === 'teachers' && (
            <div className="glass-card content-panel">
              <h3 className="panel-subtitle" style={{ display: 'flex', gap: '6px', alignItems: 'center', marginBottom: '20px' }}>
                <Users size={18} color="var(--color-indigo)" /> CSE Department Faculty Audit Board
              </h3>
              
              <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                {teachers.map((t, idx) => (
                  <div key={idx} style={{
                    display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                    padding: '16px 20px', background: 'rgba(255,255,255,0.01)',
                    border: '1px solid rgba(255,255,255,0.04)', borderRadius: '12px'
                  }}>
                    <div>
                      <div style={{ fontWeight: 700, fontSize: '1.05rem', color: 'white' }}>{t.name}</div>
                      <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Expertise: {t.subjectExpertise || 'Computer Science'} | Email: {t.email || t.contactInfo}</span>
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginTop: '6px' }}>
                        {t.assignedClasses ? t.assignedClasses.map((cls, i) => (
                          <span key={i} style={{ fontSize: '0.7rem', background: 'rgba(79,70,229,0.1)', color: 'var(--color-indigo)', padding: '2px 8px', borderRadius: '4px' }}>{cls}</span>
                        )) : <span style={{ fontSize: '0.7rem', background: 'rgba(79,70,229,0.1)', color: 'var(--color-indigo)', padding: '2px 8px', borderRadius: '4px' }}>Class 10</span>}
                      </div>
                    </div>

                    <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                      <span style={{
                        fontSize: '0.75rem', fontWeight: 600, padding: '4px 10px', borderRadius: '6px',
                        background: t.verificationStatus === 'Verified' ? 'rgba(16,185,129,0.15)' : 'rgba(249,115,22,0.15)',
                        color: t.verificationStatus === 'Verified' ? 'var(--color-emerald)' : 'var(--color-orange)'
                      }}>
                        {t.verificationStatus || 'Verified'}
                      </span>
                      <button 
                        className="btn-secondary" 
                        style={{ padding: '6px 14px', fontSize: '0.8rem' }}
                        onClick={() => handleAuditTeacher(t.name)}
                      >
                        Audit Compliance
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB CONTENT: STUDENT RISK ANALYTICS */}
          {activeSubTab === 'students' && analytics && (
            <div style={{ display: 'grid', gridTemplateColumns: '1.3fr 1fr', gap: '24px' }}>
              
              {/* At Risk List */}
              <div className="glass-card content-panel">
                <h3 className="panel-subtitle" style={{ display: 'flex', gap: '6px', alignItems: 'center', marginBottom: '16px', color: '#ef4444' }}>
                  <AlertTriangle size={18} /> Student Performance Alerts
                </h3>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', marginBottom: '20px' }}>
                  AI identified students who fall below the department's compliance limits for attendance or exam scores.
                </p>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  {analytics.atRiskStudents.map((stud, idx) => (
                    <div key={idx} style={{
                      padding: '14px', background: 'rgba(239, 68, 68, 0.03)',
                      border: '1px solid rgba(239, 68, 68, 0.12)', borderRadius: '10px',
                      display: 'flex', justifyContent: 'space-between', alignItems: 'center'
                    }}>
                      <div>
                        <div style={{ fontWeight: 700, fontSize: '0.95rem' }}>{stud.name}</div>
                        <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Class: {stud.class} | Issue: {stud.issue}</span>
                      </div>
                      <span style={{
                        fontSize: '0.7rem', fontWeight: 700, padding: '2px 8px', borderRadius: '4px',
                        background: stud.priority === 'High' ? 'rgba(239,68,68,0.2)' : 'rgba(249,115,22,0.2)',
                        color: stud.priority === 'High' ? '#ef4444' : 'var(--color-orange)'
                      }}>
                        {stud.priority} Priority
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Stats Panel */}
              <div className="glass-card content-panel">
                <h3 className="panel-subtitle" style={{ display: 'flex', gap: '6px', alignItems: 'center', marginBottom: '20px' }}>
                  <BarChart3 size={18} color="var(--color-cyan)" /> Academic Indicators
                </h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                  <div style={{ borderBottom: '1px solid var(--border-light)', paddingBottom: '10px' }}>
                    <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Department Attendance Average</span>
                    <div style={{ fontSize: '1.8rem', fontWeight: 800, color: 'white', marginTop: '4px' }}>{analytics.averageAttendance}</div>
                  </div>
                  <div style={{ borderBottom: '1px solid var(--border-light)', paddingBottom: '10px' }}>
                    <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Top Placement Score</span>
                    <div style={{ fontSize: '1.8rem', fontWeight: 800, color: 'var(--color-emerald)', marginTop: '4px' }}>{analytics.topScore}</div>
                  </div>
                  <div>
                    <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Active Mentorship Sessions</span>
                    <div style={{ fontSize: '1.8rem', fontWeight: 800, color: 'var(--color-indigo)', marginTop: '4px' }}>12 sessions/week</div>
                  </div>
                </div>
              </div>

            </div>
          )}

          {/* TAB CONTENT: RESOURCE ALLOCATION */}
          {activeSubTab === 'resources' && resources && (
            <div className="glass-card content-panel">
              <h3 className="panel-subtitle" style={{ display: 'flex', gap: '6px', alignItems: 'center', marginBottom: '20px' }}>
                <Building2 size={18} color="var(--color-pink)" /> Department Infrastructure & Resource Registry
              </h3>
              
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '20px' }}>
                {resources.classroomAllocations.map((alloc, idx) => (
                  <div key={idx} style={{
                    padding: '16px', background: 'rgba(255,255,255,0.01)',
                    border: '1px solid rgba(255,255,255,0.03)', borderRadius: '12px'
                  }}>
                    <h4 style={{ margin: '0 0 6px 0', fontSize: '1rem', color: 'white' }}>{alloc.room}</h4>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '8px' }}>
                      Status: <strong style={{ color: alloc.status.includes('Available') ? 'var(--color-emerald)' : 'var(--color-orange)' }}>{alloc.status}</strong>
                    </div>
                    <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Assigned Schedule: {alloc.schedules}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB CONTENT: SECURITY AUDIT LOGS */}
          {activeSubTab === 'audit' && (
            <div className="glass-card content-panel">
              <h3 className="panel-subtitle" style={{ display: 'flex', gap: '6px', alignItems: 'center', marginBottom: '16px' }}>
                <Building2 size={18} color="var(--color-orange)" /> Security & Activity Audit Console
              </h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', marginBottom: '20px' }}>
                Auditing user logins, signup registries, marketplace listings creation and database updates.
              </p>

              <div style={{ overflowX: 'auto' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.85rem', textAlign: 'left' }}>
                  <thead>
                    <tr style={{ borderBottom: '1px solid var(--border-medium)', color: 'var(--text-muted)' }}>
                      <th style={{ padding: '12px' }}>Timestamp</th>
                      <th style={{ padding: '12px' }}>User (Email)</th>
                      <th style={{ padding: '12px' }}>Event Action</th>
                      <th style={{ padding: '12px' }}>Details Description</th>
                    </tr>
                  </thead>
                  <tbody>
                    {auditLogs.length === 0 ? (
                      <tr>
                        <td colSpan="4" style={{ padding: '24px', textAlign: 'center', color: 'var(--text-muted)' }}>
                          No audit telemetry recorded.
                        </td>
                      </tr>
                    ) : (
                      auditLogs.map((log, idx) => (
                        <tr key={log._id || idx} style={{ borderBottom: '1px solid var(--border-light)' }}>
                          <td style={{ padding: '12px', color: 'var(--text-secondary)' }}>
                            {new Date(log.timestamp).toLocaleString('en-IN')}
                          </td>
                          <td style={{ padding: '12px' }}>
                            <strong>{log.userName}</strong> <br />
                            <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{log.userEmail}</span>
                          </td>
                          <td style={{ padding: '12px' }}>
                            <span style={{ 
                              fontSize: '0.7rem', fontWeight: 700, padding: '2px 8px', borderRadius: '4px',
                              background: log.action === 'LOGIN' ? 'rgba(6,182,212,0.15)' : log.action.includes('DELETE') ? 'rgba(239,68,68,0.15)' : 'rgba(16,185,129,0.15)',
                              color: log.action === 'LOGIN' ? 'var(--color-cyan)' : log.action.includes('DELETE') ? '#f87171' : 'var(--color-emerald)'
                            }}>
                              {log.action}
                            </span>
                          </td>
                          <td style={{ padding: '12px', color: 'var(--text-secondary)' }}>{log.details}</td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          )}

        </div>
      </div>
      <FloatingAIAssistant />
    </>
  );
};

export default HODDashboard;
