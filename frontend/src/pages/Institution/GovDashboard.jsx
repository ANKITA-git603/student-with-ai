import React, { useState, useEffect } from 'react';
import Navbar from '../../components/layout/Navbar';
import FloatingAIAssistant from '../../components/ai/FloatingAIAssistant';
import { 
  Globe, Users, Building, TrendingUp, AlertTriangle, ShieldCheck, 
  Info, BarChart3, Loader2, ArrowUp, ArrowDown, Minus, Activity, 
  FileText, Award, Check, X, ShieldAlert 
} from 'lucide-react';
import './GovDashboard.css';

const GovDashboard = () => {
  const [analytics, setAnalytics] = useState(null);
  const [schools, setSchools] = useState([]);
  const [scholarships, setScholarships] = useState([]);
  const [purchases, setPurchases] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('analytics'); // 'analytics', 'schools', 'scholarships', 'directives', 'purchases'
  const [toastMessage, setToastMessage] = useState(null);

  const showToast = (message) => {
    setToastMessage(message);
    setTimeout(() => setToastMessage(null), 4000);
  };

  const handleCreateDirective = () => {
    const policyText = prompt("Enter national policy framework or curriculum directive to broadcast:");
    if (!policyText || !policyText.trim()) return;
    
    setAnalytics(prev => ({
      ...prev,
      aiAlerts: [
        { type: "success", message: `POLICY DIRECTIVE DEPLOYED: "${policyText.trim()}" successfully deployed to all regional institutions.` },
        ...prev.aiAlerts
      ]
    }));
    showToast("📢 Policy framework deployed and broadcasted successfully to all 8,620 connected schools across all districts!");
  };

  const loadData = () => {
    setLoading(true);
    Promise.all([
      fetch('/api/gov/analytics').then(res => res.json()),
      fetch('/api/gov/schools').then(res => res.json()),
      fetch('/api/gov/scholarships').then(res => res.json()),
      fetch('/api/gov/purchases').then(res => res.json())
    ])
      .then(([analyticsRes, schoolsRes, scholarshipsRes, purchasesRes]) => {
        if (analyticsRes.success) setAnalytics(analyticsRes.data);
        if (schoolsRes.success) setSchools(schoolsRes.data);
        if (scholarshipsRes.success) setScholarships(scholarshipsRes.data);
        if (purchasesRes && purchasesRes.success) setPurchases(purchasesRes.data);
        setLoading(false);
      })
      .catch(err => {
        console.error("Error loading government modules:", err);
        setLoading(false);
      });
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleApproveSchool = async (schoolId, status) => {
    try {
      const res = await fetch('/api/gov/schools/approve', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ schoolId, status })
      });
      const data = await res.json();
      if (data.success) {
        showToast(`Institution successfully marked as ${status}!`);
        // Refresh school list state locally
        setSchools(prev => prev.map(s => s._id === schoolId ? { ...s, verificationStatus: status } : s));
      }
    } catch (err) {
      console.error(err);
      showToast("Error updating school approval status.");
    }
  };

  const handleApproveScholarship = async (scholarshipId, status) => {
    try {
      const res = await fetch('/api/gov/scholarships/approve', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ scholarshipId, status })
      });
      const data = await res.json();
      if (data.success) {
        showToast(`Scholarship request marked as ${status}!`);
        // Update state locally
        setScholarships(prev => prev.map(s => s._id === scholarshipId ? { ...s, status } : s));
      }
    } catch (err) {
      console.error(err);
      showToast("Error updating scholarship status.");
    }
  };

  const getTrendIcon = (trend) => {
    if (trend === 'up') return <ArrowUp size={14} className="text-emerald-500" />;
    if (trend === 'down') return <ArrowDown size={14} className="text-rose-500" />;
    return <Minus size={14} className="text-muted" />;
  };

  if (loading || !analytics) {
    return (
      <div style={{ background: 'var(--bg-primary)', height: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <Loader2 className="animate-spin text-indigo-500" size={48} />
      </div>
    );
  }

  return (
    <>
      <Navbar />

      {toastMessage && (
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
          {toastMessage}
        </div>
      )}

      <div className="gov-dashboard" style={{ background: 'var(--bg-primary)', paddingBottom: '80px' }}>
        <div className="container">
          
          {/* Header */}
          <div className="gov-header" style={{ marginBottom: '20px' }}>
            <div>
              <h1 className="gov-title">Government <span className="gradient-text">Ecosystem Console</span></h1>
              <p className="gov-subtitle">National monitoring portal for regional curriculum parameters, institution approvals, and analytics.</p>
            </div>
            <div className="region-selector">
              <Globe size={18} className="text-indigo-400" />
              National Overview
            </div>
          </div>

          {/* Navigation Tabs */}
          <div style={{ display: 'flex', gap: '12px', marginBottom: '30px', borderBottom: '1px solid var(--border-light)', paddingBottom: '12px', flexWrap: 'wrap' }}>
            <button 
              className={activeTab === 'analytics' ? "btn-primary" : "btn-secondary"} 
              onClick={() => setActiveTab('analytics')}
              style={{ display: 'flex', gap: '6px', alignItems: 'center', padding: '10px 18px', cursor: 'pointer' }}
            >
              <BarChart3 size={16} /> Analytics & Statistics
            </button>
            <button 
              className={activeTab === 'schools' ? "btn-primary" : "btn-secondary"} 
              onClick={() => setActiveTab('schools')}
              style={{ display: 'flex', gap: '6px', alignItems: 'center', padding: '10px 18px', cursor: 'pointer' }}
            >
              <Building size={16} /> Institution Approvals
            </button>
            <button 
              className={activeTab === 'scholarships' ? "btn-primary" : "btn-secondary"} 
              onClick={() => setActiveTab('scholarships')}
              style={{ display: 'flex', gap: '6px', alignItems: 'center', padding: '10px 18px', cursor: 'pointer' }}
            >
              <Award size={16} /> Scholarships Management
            </button>
            <button 
              className={activeTab === 'purchases' ? "btn-primary" : "btn-secondary"} 
              onClick={() => setActiveTab('purchases')}
              style={{ display: 'flex', gap: '6px', alignItems: 'center', padding: '10px 18px', cursor: 'pointer' }}
            >
              <FileText size={16} /> Book Purchases
            </button>
            <button 
              className={activeTab === 'directives' ? "btn-primary" : "btn-secondary"} 
              onClick={() => setActiveTab('directives')}
              style={{ display: 'flex', gap: '6px', alignItems: 'center', padding: '10px 18px', cursor: 'pointer' }}
            >
              <FileText size={16} /> Directives & Policies
            </button>
          </div>

          {/* Macro Metrics Section */}
          <div className="macro-metrics">
            <div className="macro-card">
              <div className="macro-label"><Users size={18} /> Total Students</div>
              <div className="macro-value">{analytics.totalStudents}</div>
            </div>
            <div className="macro-card">
              <div className="macro-label"><Building size={18} /> Connected Schools</div>
              <div className="macro-value">{analytics.totalSchools}</div>
            </div>
            <div className="macro-card">
              <div className="macro-label"><TrendingUp size={18} /> Literacy Growth</div>
              <div className="macro-value text-emerald-400">{analytics.averageLiteracyGrowth}</div>
            </div>
            <div className="macro-card">
              <div className="macro-label"><Activity size={18} /> Active Districts</div>
              <div className="macro-value">{analytics.activeDistricts}</div>
            </div>
          </div>

          {/* TAB 1: ANALYTICS & STATISTICS */}
          {activeTab === 'analytics' && (
            <div className="gov-grid">
              <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-6)' }}>
                <div className="gov-panel">
                  <div className="panel-header">
                    <BarChart3 className="text-indigo-400" />
                    Regional Literacy & Enrollment Trends (YTD)
                  </div>
                  <div className="svg-chart-container">
                    <svg viewBox="0 0 800 200" className="gov-chart" style={{ width: '100%' }}>
                      {/* Grid Lines */}
                      <line x1="40" y1="20" x2="760" y2="20" stroke="rgba(255,255,255,0.05)" />
                      <line x1="40" y1="100" x2="760" y2="100" stroke="rgba(255,255,255,0.05)" />
                      <line x1="40" y1="180" x2="760" y2="180" stroke="rgba(255,255,255,0.1)" />

                      {/* Simplified Trend Line */}
                      <polyline
                        fill="none"
                        stroke="var(--color-indigo)"
                        strokeWidth="3"
                        points={analytics.regionalTrends.map((t, i) => `${(i * 170) + 70},${180 - t.literacy}`).join(' ')}
                      />
                      {/* Enrollment Bar Mock */}
                      {analytics.regionalTrends.map((t, i) => (
                        <rect 
                          key={i} 
                          x={(i * 170) + 60} 
                          y={180 - t.enrollment} 
                          width="20" 
                          height={t.enrollment} 
                          fill="rgba(16, 185, 129, 0.2)" 
                          rx="4"
                        />
                      ))}
                      {/* Labels */}
                      {analytics.regionalTrends.map((t, i) => (
                        <text key={i} x={(i * 170) + 70} y="195" fontSize="12" fill="var(--text-muted)" textAnchor="middle">{t.month}</text>
                      ))}
                    </svg>
                    <div className="chart-legend" style={{ display: 'flex', gap: '16px', justifyContent: 'center', marginTop: '10px' }}>
                      <span className="legend-item" style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.85rem' }}><span style={{ width: 8, height: 8, borderRadius: '50%', background: 'var(--color-indigo)', display: 'inline-block' }}></span> Literacy Rate (%)</span>
                      <span className="legend-item" style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.85rem' }}><span style={{ width: 8, height: 8, borderRadius: '50%', background: 'rgba(16, 185, 129, 0.5)', display: 'inline-block' }}></span> Enrollment Count</span>
                    </div>
                  </div>
                </div>

                {/* Ecosystem Health Alerts */}
                <div className="gov-panel">
                  <div className="panel-header">
                    <Activity className="text-emerald-400" />
                    EduVerse AI Health Alerts
                  </div>
                  <div className="alerts-container">
                    {analytics.aiAlerts.map((alert, idx) => {
                      let Icon = Info;
                      let alertClass = 'alert-info';
                      
                      if (alert.type === 'warning') {
                        Icon = AlertTriangle;
                        alertClass = 'alert-warning';
                      } else if (alert.type === 'success') {
                        Icon = ShieldCheck;
                        alertClass = 'alert-success';
                      } else if (alert.type === 'error') {
                        Icon = ShieldAlert;
                        alertClass = 'alert-danger';
                      }

                      return (
                        <div key={idx} className={`alert-item ${alertClass}`} style={{ background: 'rgba(255,255,255,0.01)', border: '1px solid rgba(255,255,255,0.05)', borderRadius: '10px', padding: '12px', display: 'flex', gap: '10px', alignItems: 'center' }}>
                          <Icon size={18} style={{ flexShrink: 0 }} />
                          <div style={{ fontSize: '0.85rem' }}>{alert.message}</div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Sidebar */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-6)' }}>
                {/* Top Performing Districts */}
                <div className="gov-panel">
                  <div className="panel-header">
                    <TrendingUp className="text-orange-400" />
                    Top Districts
                  </div>
                  <div className="district-list">
                    {analytics.topPerformingDistricts.map((district, idx) => (
                      <div key={idx} className="district-item">
                        <div className="district-info">
                          <div className="district-name">{idx + 1}. {district.name}</div>
                          <div className="district-score" style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Score: {district.score}</div>
                        </div>
                        {getTrendIcon(district.trend)}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: SCHOOL APPROVALS */}
          {activeTab === 'schools' && (
            <div className="gov-panel">
              <div className="panel-header">
                <Building className="text-indigo-400" />
                Regional Campus Approvals & Verification Portal
              </div>
              <p style={{ color: 'var(--text-secondary)', marginBottom: '20px', fontSize: '0.9rem' }}>
                Review and update operational approval statuses for schools, colleges, and coaching centers registered on the EduVerse platform.
              </p>
              
              <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                {schools.length === 0 ? (
                  <p style={{ color: 'var(--text-muted)', textAlign: 'center', padding: '20px' }}>No registered campuses found.</p>
                ) : (
                  schools.map(sch => (
                    <div key={sch._id || sch.id} style={{
                      display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                      padding: '16px 20px', background: 'rgba(255,255,255,0.01)',
                      border: '1px solid rgba(255,255,255,0.04)', borderRadius: '12px',
                      flexWrap: 'wrap', gap: '12px'
                    }}>
                      <div>
                        <div style={{ fontWeight: 700, fontSize: '1.05rem', color: 'white' }}>{sch.name}</div>
                        <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '4px', display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
                          <span><strong>Email:</strong> {sch.email}</span>
                          <span><strong>Phone:</strong> {sch.phoneNumber || 'N/A'}</span>
                          <span><strong>District:</strong> {sch.district || 'N/A'}</span>
                        </div>
                        <div style={{ marginTop: '8px', display: 'flex', gap: '8px' }}>
                          <span style={{
                            fontSize: '0.7rem', fontWeight: 700, padding: '2px 8px', borderRadius: '4px',
                            background: 'rgba(79, 70, 229, 0.15)', color: 'var(--color-indigo)', textTransform: 'uppercase'
                          }}>
                            {sch.role}
                          </span>
                          <span style={{
                            fontSize: '0.7rem', fontWeight: 700, padding: '2px 8px', borderRadius: '4px',
                            background: sch.verificationStatus === 'Verified' ? 'rgba(16, 185, 129, 0.15)' : sch.verificationStatus === 'Rejected' ? 'rgba(239, 68, 68, 0.15)' : 'rgba(249, 115, 22, 0.15)',
                            color: sch.verificationStatus === 'Verified' ? 'var(--color-emerald)' : sch.verificationStatus === 'Rejected' ? '#ef4444' : 'var(--color-orange)'
                          }}>
                            Status: {sch.verificationStatus || 'Pending'}
                          </span>
                        </div>
                      </div>
                      
                      <div style={{ display: 'flex', gap: '10px' }}>
                        <button 
                          className="btn-primary" 
                          style={{ padding: '6px 12px', fontSize: '0.8rem', display: 'flex', gap: '4px', alignItems: 'center', background: 'var(--color-emerald)' }}
                          onClick={() => handleApproveSchool(sch._id || sch.id, 'Verified')}
                        >
                          <Check size={14} /> Verify
                        </button>
                        <button 
                          className="btn-secondary" 
                          style={{ padding: '6px 12px', fontSize: '0.8rem', display: 'flex', gap: '4px', alignItems: 'center', borderColor: '#ef4444', color: '#ef4444' }}
                          onClick={() => handleApproveSchool(sch._id || sch.id, 'Rejected')}
                        >
                          <X size={14} /> Reject
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}

          {/* TAB 3: SCHOLARSHIP MANAGEMENT */}
          {activeTab === 'scholarships' && (
            <div className="gov-panel">
              <div className="panel-header">
                <Award className="text-orange-400" />
                National Merit & EWS Scholarship Approval Panel
              </div>
              <p style={{ color: 'var(--text-secondary)', marginBottom: '20px', fontSize: '0.9rem' }}>
                Verify, audit, and disburse scholarship funds for applications registered under state-supported educational schemes.
              </p>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                {scholarships.length === 0 ? (
                  <p style={{ color: 'var(--text-muted)', textAlign: 'center', padding: '20px' }}>No scholarship applications found.</p>
                ) : (
                  scholarships.map(sch => (
                    <div key={sch._id} style={{
                      display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                      padding: '16px 20px', background: 'rgba(255,255,255,0.01)',
                      border: '1px solid rgba(255,255,255,0.04)', borderRadius: '12px'
                    }}>
                      <div>
                        <div style={{ fontWeight: 700, fontSize: '1.05rem', color: 'white' }}>{sch.studentName}</div>
                        <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Scheme: {sch.programName} | Grant Amount: ₹{sch.amount.toLocaleString()}</span>
                        <div style={{ marginTop: '6px' }}>
                          <span style={{
                            fontSize: '0.75rem', fontWeight: 600, padding: '2px 8px', borderRadius: '4px',
                            background: sch.status === 'Approved' ? 'rgba(16, 185, 129, 0.15)' : sch.status === 'Rejected' ? 'rgba(239, 68, 68, 0.15)' : 'rgba(249, 115, 22, 0.15)',
                            color: sch.status === 'Approved' ? 'var(--color-emerald)' : sch.status === 'Rejected' ? '#ef4444' : 'var(--color-orange)'
                          }}>
                            Status: {sch.status}
                          </span>
                        </div>
                      </div>

                      {sch.status === 'Pending' && (
                        <div style={{ display: 'flex', gap: '10px' }}>
                          <button 
                            className="btn-primary" 
                            style={{ padding: '6px 12px', fontSize: '0.8rem', display: 'flex', gap: '4px', alignItems: 'center', background: 'var(--color-emerald)' }}
                            onClick={() => handleApproveScholarship(sch._id, 'Approved')}
                          >
                            <Check size={14} /> Approve
                          </button>
                          <button 
                            className="btn-secondary" 
                            style={{ padding: '6px 12px', fontSize: '0.8rem', display: 'flex', gap: '4px', alignItems: 'center', borderColor: '#ef4444', color: '#ef4444' }}
                            onClick={() => handleApproveScholarship(sch._id, 'Rejected')}
                          >
                            <X size={14} /> Decline
                          </button>
                        </div>
                      )}
                    </div>
                  ))
                )}
              </div>
            </div>
          )}

          {/* TAB 5: BOOK PURCHASES */}
          {activeTab === 'purchases' && (
            <div className="gov-panel">
              <div className="panel-header">
                <FileText className="text-indigo-400" />
                Student Book Purchase Transaction Auditing
              </div>
              <p style={{ color: 'var(--text-secondary)', marginBottom: '20px', fontSize: '0.9rem' }}>
                Verify, inspect and track all textbooks, resources and study packages bought by students across state institutions.
              </p>

              <div style={{ overflowX: 'auto' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.85rem', textAlign: 'left' }}>
                  <thead>
                    <tr style={{ borderBottom: '1px solid var(--border-medium)', color: 'var(--text-muted)' }}>
                      <th style={{ padding: '12px' }}>Timestamp</th>
                      <th style={{ padding: '12px' }}>Student Info</th>
                      <th style={{ padding: '12px' }}>Book Title</th>
                      <th style={{ padding: '12px' }}>Price</th>
                      <th style={{ padding: '12px' }}>Qty</th>
                      <th style={{ padding: '12px' }}>Total Charged</th>
                    </tr>
                  </thead>
                  <tbody>
                    {purchases.length === 0 ? (
                      <tr>
                        <td colSpan="6" style={{ padding: '24px', textAlign: 'center', color: 'var(--text-muted)' }}>
                          No book purchases recorded in the state.
                        </td>
                      </tr>
                    ) : (
                      purchases.map((bp, idx) => (
                        <tr key={bp._id || idx} style={{ borderBottom: '1px solid var(--border-light)' }}>
                          <td style={{ padding: '12px', color: 'var(--text-secondary)' }}>
                            {new Date(bp.timestamp).toLocaleString('en-IN')}
                          </td>
                          <td style={{ padding: '12px' }}>
                            <strong>{bp.studentName}</strong> <br />
                            <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{bp.studentEmail}</span>
                          </td>
                          <td style={{ padding: '12px' }}>
                            <strong>{bp.bookTitle}</strong> <br />
                            <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>By {bp.bookAuthor}</span>
                          </td>
                          <td style={{ padding: '12px' }}>₹{bp.price}</td>
                          <td style={{ padding: '12px' }}>{bp.quantity}</td>
                          <td style={{ padding: '12px', color: 'var(--color-emerald)', fontWeight: 700 }}>₹{bp.price * bp.quantity}</td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* TAB 4: POLICY DIRECTIVES */}
          {activeTab === 'directives' && (
            <div className="gov-panel" style={{ maxWidth: '650px', margin: '0 auto' }}>
              <div className="panel-header">
                <FileText className="text-purple-400" />
                Curriculum Policy Framework Deployment
              </div>
              <p style={{ color: 'var(--text-secondary)', marginBottom: '24px', fontSize: '0.9rem', lineHeight: 1.5 }}>
                Deploy new syllabus standards, textbook updates, or operational directives directly to the dashboards of all connected institutions and coaching centers instantly.
              </p>
              
              <div style={{ padding: '20px', background: 'rgba(79, 70, 229, 0.05)', border: '1px solid rgba(79,70,229,0.2)', borderRadius: '12px', marginBottom: '24px' }}>
                <h4 style={{ margin: '0 0 8px 0', fontSize: '0.95rem', display: 'flex', alignItems: 'center', gap: '6px' }} className="gradient-text">
                  <Activity size={16} /> Broadcast Statistics
                </h4>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                  <div>Target Schools: <strong>8,620</strong></div>
                  <div>Regional Districts: <strong>148</strong></div>
                  <div>Delivery Channels: <strong>Dashboard alerts & SMS</strong></div>
                  <div>Compliance Rate Required: <strong>100%</strong></div>
                </div>
              </div>

              <button className="btn-primary" style={{ width: '100%', padding: '12px' }} onClick={handleCreateDirective}>
                Deploy & Broadcast Directive
              </button>
            </div>
          )}

        </div>
      </div>
      <FloatingAIAssistant />
    </>
  );
};

export default GovDashboard;
