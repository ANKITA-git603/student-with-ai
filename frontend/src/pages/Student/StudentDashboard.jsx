import React, { useState, useEffect } from 'react';
import Navbar from '../../components/layout/Navbar';
import FloatingAIAssistant from '../../components/ai/FloatingAIAssistant';
import { 
  Activity, Calendar, Brain, Clock, Loader2, Sparkles, 
  Phone, MapPin, Hash, GraduationCap, Building, Edit3, UserCheck, X 
} from 'lucide-react';
import './StudentDashboard.css';

const MP_DISTRICTS = [
  'Agar Malwa', 'Alirajpur', 'Anuppur', 'Ashoknagar', 'Balaghat', 'Barwani', 'Betul', 
  'Bhind', 'Bhopal', 'Burhanpur', 'Chhatarpur', 'Chhindwara', 'Damoh', 'Datia', 
  'Dewas', 'Dhar', 'Dindori', 'Guna', 'Gwalior', 'Harda', 'Narmadapuram', 'Indore', 
  'Jabalpur', 'Jhabua', 'Katni', 'Khandwa', 'Khargone', 'Mandla', 'Mandsaur', 
  'Morena', 'Narsinghpur', 'Neemuch', 'Niwari', 'Panna', 'Raisen', 'Rajgarh', 
  'Ratlam', 'Rewa', 'Sagar', 'Satna', 'Sehore', 'Seoni', 'Shahdol', 'Shajapur', 
  'Sheopur', 'Shivpuri', 'Sidhi', 'Singrauli', 'Tikamgarh', 'Ujjain', 'Umaria', 
  'Vidisha', 'Mauganj', 'Maihar', 'Pandhurna'
];

const MP_INSTITUTIONS = {
  school: [
    'Delhi Public School (DPS), Bhopal',
    'Delhi Public School (DPS), Indore',
    'The Daly College, Indore',
    'Sharda Vihar School, Bhopal',
    'St. Paul Higher Secondary School, Indore',
    'Campion School, Bhopal',
    'Carmel Convent School, Bhopal',
    'St. Joseph\'s Co-Ed School, Bhopal',
    'Advanced Academy, Indore',
    'Emerald Heights International School, Indore',
    'Billabong High International School, Bhopal',
    'Sagar Public School, Bhopal',
    'Kendriya Vidyalaya No. 1, Bhopal',
    'Kendriya Vidyalaya, Indore',
    'Army Public School, Mhow'
  ],
  college: [
    'MANIT, Bhopal (Maulana Azad National Institute of Technology)',
    'IIT Indore (Indian Institute of Technology)',
    'SGSITS, Indore (Shri Govindram Seksaria Institute of Technology and Science)',
    'DAVV, Indore (Devi Ahilya Vishwavidyalaya)',
    'LNCT, Bhopal (Lakshmi Narain College of Technology)',
    'IIITM, Gwalior (Atal Bihari Vajpayee Indian IIITM)',
    'MITS, Gwalior (Madhav Institute of Technology and Science)',
    'IPS Academy, Indore',
    'Barkatullah University, Bhopal',
    'RDVV, Jabalpur (Rani Durgavati Vishwavidyalaya)',
    'Oriental Institute of Science and Technology, Bhopal',
    'Amity University, Gwalior',
    'Prestige Institute of Management, Indore',
    'IIIT Bhopal',
    'LNCT Indore'
  ],
  coaching: [
    'Allen Career Institute, Indore',
    'Allen Career Institute, Bhopal',
    'Resonance, Indore',
    'Resonance, Bhopal',
    'FIITJEE, Indore',
    'FIITJEE, Bhopal',
    'Physics Wallah (PW) Vidyapeeth, Indore',
    'Physics Wallah (PW) Vidyapeeth, Bhopal',
    'Kautilya Academy, Indore',
    'Sharma Academy, Indore',
    'Aakash Institute, Indore',
    'Aakash Institute, Bhopal',
    'L排 Career Institute, Indore',
    'Career Launcher, Bhopal',
    'PT Education, Indore'
  ]
};

const StudentDashboard = () => {
  const [analytics, setAnalytics] = useState(null);
  const [schedule, setSchedule] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isOptimizing, setIsOptimizing] = useState(false);

  // Profile fields & details
  const [user, setUser] = useState(() => {
    const userStr = localStorage.getItem('eduverse_user');
    return userStr ? JSON.parse(userStr) : null;
  });

  const [isEditing, setIsEditing] = useState(false);
  const [phoneInput, setPhoneInput] = useState(user?.phoneNumber || '');
  const [districtInput, setDistrictInput] = useState(user?.district || '');
  const [rollInput, setRollInput] = useState(user?.rollNumber || '');
  const [courseInput, setCourseInput] = useState(user?.course || '');
  const [instTypeInput, setInstTypeInput] = useState(user?.institutionType || 'none');
  const [instNameInput, setInstNameInput] = useState(user?.institutionName || '');
  const [searchInst, setSearchInst] = useState('');
  const [showInstDropdown, setShowInstDropdown] = useState(false);
  const [updating, setUpdating] = useState(false);
  const [msg, setMsg] = useState(null);

  const today = new Date().toLocaleDateString('en-IN', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });

  const handleOptimizeSchedule = async () => {
    setIsOptimizing(true);
    try {
      const res = await fetch('/api/student/schedule/optimize', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' }
      });
      const data = await res.json();
      if (data.success) {
        setAnalytics(data.analytics);
        setSchedule(data.schedule);
      }
    } catch (err) {
      console.error("Optimization failed", err);
    } finally {
      setIsOptimizing(false);
    }
  };

  const handleSaveChanges = async (e) => {
    e.preventDefault();
    setUpdating(true);
    setMsg(null);
    const token = localStorage.getItem('eduverse_token');

    try {
      const res = await fetch('/api/student/institution', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          phoneNumber: phoneInput,
          district: districtInput,
          rollNumber: rollInput,
          course: courseInput,
          institutionType: instTypeInput,
          institutionName: instNameInput
        })
      });
      const data = await res.json();
      if (res.ok && data.success) {
        const updatedUser = { ...user, ...data.user };
        setUser(updatedUser);
        localStorage.setItem('eduverse_user', JSON.stringify(updatedUser));
        setIsEditing(false);
        setMsg({ type: 'success', text: 'Student details updated successfully!' });
      } else {
        setMsg({ type: 'error', text: data.message || 'Failed to update details.' });
      }
    } catch (err) {
      console.error(err);
      setMsg({ type: 'error', text: 'Server error updating profile.' });
    } finally {
      setUpdating(false);
    }
  };

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const [analyticsRes, scheduleRes] = await Promise.all([
          fetch('/api/student/analytics'),
          fetch('/api/student/schedule')
        ]);
        
        const analyticsData = await analyticsRes.json();
        const scheduleData = await scheduleRes.json();
        
        setAnalytics(analyticsData);
        setSchedule(scheduleData);
      } catch (err) {
        console.error("Failed to load dashboard data", err);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  return (
    <>
      <Navbar />
      
      <main className="container" style={{ padding: 'var(--spacing-8) 0' }}>
        <div className="dashboard-header">
          <h1 className="dashboard-title">Welcome back, {user ? user.name : 'Alex'}! 👋</h1>
          <p className="dashboard-subtitle">Here is your AI-curated daily learning overview.</p>
        </div>

        {loading ? (
          <div className="flex-center" style={{ height: '300px' }}>
            <Loader2 className="animate-spin gradient-text" size={40} />
          </div>
        ) : (
          <div className="dashboard-grid">
            
            {/* Visually Premium Student Account panel in dark theme & light text */}
            <div className="panel student-account-card" style={{ gridColumn: 'span 12', background: 'var(--bg-secondary)', border: '1px solid var(--border-medium)', position: 'relative' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid var(--border-light)', paddingBottom: '12px', marginBottom: '16px', flexWrap: 'wrap', gap: '10px' }}>
                <div>
                  <span style={{ fontSize: '0.75rem', fontWeight: 700, letterSpacing: '0.05em', color: 'var(--color-indigo)', textTransform: 'uppercase' }}>STUDENT ACCOUNT DETAILS</span>
                  <h3 style={{ margin: '4px 0 0 0', fontSize: '1.25rem', fontWeight: 800 }}>Profile Parameters</h3>
                </div>
                <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <Calendar size={14} />
                  <span>{today}</span>
                </div>
              </div>

              {msg && (
                <div style={{
                  padding: '10px 14px',
                  borderRadius: '8px',
                  marginBottom: '16px',
                  fontSize: '0.85rem',
                  background: msg.type === 'success' ? 'rgba(16, 185, 129, 0.15)' : 'rgba(239, 68, 68, 0.15)',
                  color: msg.type === 'success' ? 'var(--color-emerald)' : '#f87171',
                  border: msg.type === 'success' ? '1px solid rgba(16, 185, 129, 0.3)' : '1px solid rgba(239, 68, 68, 0.3)'
                }}>
                  {msg.text}
                </div>
              )}

              {!isEditing ? (
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '24px' }}>
                  <div style={{ display: 'flex', gap: '16px', alignItems: 'center', flexWrap: 'wrap' }}>
                    <div style={{ width: '60px', height: '60px', borderRadius: '50%', background: 'linear-gradient(135deg, var(--color-indigo), var(--color-cyan))', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.5rem', fontWeight: 800 }}>
                      {user ? user.name.charAt(0).toUpperCase() : 'A'}
                    </div>
                    <div>
                      <h4 style={{ margin: 0, fontSize: '1.15rem', color: 'white' }}>{user ? user.name : 'Alex'}</h4>
                      <p style={{ margin: '2px 0 8px 0', fontSize: '0.85rem', color: 'var(--text-muted)' }}>{user ? user.email : 'student@eduverse.ai'}</p>
                      
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '14px', fontSize: '0.85rem' }}>
                        <div><strong style={{ color: 'var(--text-secondary)' }}>Phone:</strong> <span style={{ color: 'white' }}>{user?.phoneNumber || 'Not Provided'}</span></div>
                        <div><strong style={{ color: 'var(--text-secondary)' }}>District:</strong> <span style={{ color: 'white' }}>{user?.district || 'Not Provided'}</span></div>
                        <div><strong style={{ color: 'var(--text-secondary)' }}>Roll No:</strong> <span style={{ color: 'white' }}>{user?.rollNumber || 'Not Provided'}</span></div>
                        <div><strong style={{ color: 'var(--text-secondary)' }}>Course:</strong> <span style={{ color: 'white' }}>{user?.course || 'Not Provided'}</span></div>
                      </div>
                    </div>
                  </div>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', minWidth: '220px' }}>
                    <div style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid var(--border-light)', padding: '12px', borderRadius: '12px' }}>
                      <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)', display: 'block', fontWeight: 700, textTransform: 'uppercase' }}>Affiliated Institution</span>
                      <strong style={{ fontSize: '0.95rem', color: 'white', display: 'block', marginTop: '4px' }}>
                        {user?.institutionName || 'Independent Learner'}
                      </strong>
                      {user?.institutionType && user.institutionType !== 'none' && (
                        <span style={{
                          fontSize: '0.7rem', fontWeight: 700, color: 'var(--color-indigo)',
                          background: 'rgba(79, 70, 229, 0.15)', padding: '2px 8px', borderRadius: '4px',
                          display: 'inline-block', marginTop: '6px', textTransform: 'uppercase'
                        }}>
                          {user.institutionType}
                        </span>
                      )}
                    </div>

                    <button 
                      className="btn-secondary flex-center" 
                      style={{ gap: '6px', width: '100%', padding: '8px', fontSize: '0.85rem' }}
                      onClick={() => {
                        setPhoneInput(user?.phoneNumber || '');
                        setDistrictInput(user?.district || '');
                        setRollInput(user?.rollNumber || '');
                        setCourseInput(user?.course || '');
                        setInstTypeInput(user?.institutionType || 'none');
                        setInstNameInput(user?.institutionName || '');
                        setIsEditing(true);
                      }}
                    >
                      <Edit3 size={14} /> Edit Profile Parameters
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSaveChanges} style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '16px', width: '100%' }}>
                  <div className="form-group flex-column" style={{ gap: '4px' }}>
                    <label style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Phone Number</label>
                    <input 
                      type="tel" 
                      className="auth-input" 
                      value={phoneInput} 
                      onChange={e => setPhoneInput(e.target.value.replace(/\D/g, '').slice(0, 10))} 
                      required
                    />
                  </div>

                  <div className="form-group flex-column" style={{ gap: '4px' }}>
                    <label style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Select District (MP)</label>
                    <select 
                      className="auth-input" 
                      value={districtInput} 
                      onChange={e => setDistrictInput(e.target.value)} 
                      required
                    >
                      <option value="">-- Choose District --</option>
                      {MP_DISTRICTS.map(d => <option key={d} value={d}>{d}</option>)}
                    </select>
                  </div>

                  <div className="form-group flex-column" style={{ gap: '4px' }}>
                    <label style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Roll Number</label>
                    <input 
                      type="text" 
                      className="auth-input" 
                      value={rollInput} 
                      onChange={e => setRollInput(e.target.value)} 
                      required
                    />
                  </div>

                  <div className="form-group flex-column" style={{ gap: '4px' }}>
                    <label style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Course</label>
                    <input 
                      type="text" 
                      className="auth-input" 
                      value={courseInput} 
                      onChange={e => setCourseInput(e.target.value)} 
                      required
                    />
                  </div>

                  <div className="form-group flex-column" style={{ gap: '4px' }}>
                    <label style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Institution Type</label>
                    <select 
                      className="auth-input" 
                      value={instTypeInput} 
                      onChange={e => {
                        setInstTypeInput(e.target.value);
                        setInstNameInput('');
                        setSearchInst('');
                      }}
                    >
                      <option value="none">Independent / None</option>
                      <option value="school">School</option>
                      <option value="college">College</option>
                      <option value="coaching">Coaching Center</option>
                    </select>
                  </div>

                  {instTypeInput !== 'none' && (
                    <div className="form-group flex-column" style={{ gap: '4px', position: 'relative' }}>
                      <label style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Search MP {instTypeInput}</label>
                      <input 
                        type="text" 
                        className="auth-input" 
                        placeholder={`Search MP ${instTypeInput}...`}
                        value={instNameInput || searchInst}
                        onChange={e => {
                          setSearchInst(e.target.value);
                          setInstNameInput('');
                          setShowInstDropdown(true);
                        }}
                        onFocus={() => setShowInstDropdown(true)}
                        required
                      />
                      {showInstDropdown && searchInst.trim() && !instNameInput && (
                        <div style={{
                          position: 'absolute',
                          top: '100%', left: 0, right: 0,
                          background: 'rgba(17, 22, 34, 0.98)',
                          border: '1px solid rgba(255, 255, 255, 0.12)',
                          borderRadius: '8px',
                          boxShadow: '0 12px 32px rgba(0,0,0,0.5)',
                          zIndex: 1000,
                          maxHeight: '150px',
                          overflowY: 'auto',
                          marginTop: '4px',
                          padding: '6px'
                        }}>
                          {MP_INSTITUTIONS[instTypeInput]
                            .filter(inst => inst.toLowerCase().includes(searchInst.toLowerCase()))
                            .map((inst, idx) => (
                              <div 
                                key={idx} 
                                style={{ padding: '6px 10px', fontSize: '0.85rem', color: 'white', cursor: 'pointer', borderRadius: '4px', textAlign: 'left' }}
                                onMouseDown={() => {
                                  setInstNameInput(inst);
                                  setSearchInst('');
                                  setShowInstDropdown(false);
                                }}
                                onMouseEnter={e => e.target.style.background = 'rgba(255,255,255,0.05)'}
                                onMouseLeave={e => e.target.style.background = 'none'}
                              >
                                {inst}
                              </div>
                            ))}
                        </div>
                      )}
                    </div>
                  )}

                  <div style={{ gridColumn: 'span 12', display: 'flex', gap: '12px', justifyContent: 'flex-end', marginTop: '8px' }}>
                    <button type="button" className="btn-secondary" style={{ padding: '8px 20px', fontSize: '0.85rem' }} onClick={() => setIsEditing(false)}>
                      Cancel
                    </button>
                    <button type="submit" className="btn-primary flex-center" style={{ gap: '6px', padding: '8px 20px', fontSize: '0.85rem' }} disabled={updating}>
                      {updating ? <Loader2 size={14} className="animate-spin" /> : <UserCheck size={14} />}
                      {updating ? 'Saving...' : 'Save Parameters'}
                    </button>
                  </div>
                </form>
              )}
            </div>

            {/* Quick Insights - Spans full width initially */}
            <div className="panel insights-panel">
              <h2 className="panel-title"><Brain size={18} className="gradient-text" /> AI Learning Insights</h2>
              <div style={{ display: 'flex', gap: 'var(--spacing-8)', alignItems: 'center' }}>
                <div style={{ flex: 1 }}>
                  <p style={{ color: 'var(--text-secondary)', marginBottom: 'var(--spacing-3)' }}>
                    EduVerse AI detected a <strong style={{color: 'var(--color-pink)'}}>15% drop</strong> in your performance on System Design Patterns. I have adjusted your schedule to include a micro-review session today.
                  </p>
                  <div className="insight-chips">
                    <span className="chip strong">Focus: High</span>
                    {analytics?.weakTopics?.map((topic, i) => <span key={i} className="chip weak">Review: {topic}</span>)}
                    {analytics?.strongTopics?.map((topic, i) => <span key={i} className="chip strong">Mastered: {topic}</span>)}
                  </div>
                </div>
                <div>
                  <button 
                    className="btn-primary flex-center" 
                    style={{ gap: '8px' }}
                    onClick={handleOptimizeSchedule}
                    disabled={isOptimizing}
                  >
                    {isOptimizing ? <Loader2 size={16} className="animate-spin" /> : <Sparkles size={16} />}
                    {isOptimizing ? 'Optimizing...' : 'Auto-Optimize Schedule'}
                  </button>
                </div>
              </div>
            </div>

            {/* Productivity Ring */}
            <div className="panel analytics-card">
              <h2 className="panel-title"><Activity size={18} /> Productivity Score</h2>
              <div className="progress-ring-container">
                <div className="progress-ring">
                  <span className="progress-value">{analytics?.productivityScore}%</span>
                </div>
              </div>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                You are in the top 5% of learners this week! Keep the <strong>{analytics?.studyStreak} day</strong> streak alive.
              </p>
            </div>

            {/* Timetable/Planner */}
            <div className="panel schedule-panel">
              <h2 className="panel-title flex-between" style={{ width: '100%' }}>
                <span style={{ display: 'flex', alignItems: 'center', gap: '8px' }}><Calendar size={18} /> Today's AI Schedule</span>
                <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}><Clock size={14} style={{ display: 'inline', verticalAlign: 'text-bottom' }} /> {analytics?.focusTime} focused</span>
              </h2>
              
              <div style={{ marginTop: 'var(--spacing-4)' }}>
                {schedule.map(item => (
                  <div key={item.id} className="schedule-item">
                    <div className="schedule-time">{item.time}</div>
                    <div className={`schedule-badge badge-${item.type}`}>{item.type}</div>
                    <div className="schedule-title">{item.title}</div>
                  </div>
                ))}
              </div>
            </div>

          </div>
        )}
      </main>

      <FloatingAIAssistant />
    </>
  );
};

export default StudentDashboard;
