import React, { useState, useEffect } from 'react';
import Navbar from '../../components/layout/Navbar';
import FloatingAIAssistant from '../../components/ai/FloatingAIAssistant';
import { 
  Video, DollarSign, Users, Star, UploadCloud, TrendingUp, Sparkles, 
  Loader2, AlertCircle, Plus, BookOpen, FileText, CheckSquare, Trash2, HelpCircle 
} from 'lucide-react';
import './TeacherDashboard.css';

const TeacherDashboard = () => {
  const [data, setData] = useState({
    teacherInfo: { name: "Dr. Sarah Chen", rating: 4.9, students: 12450 },
    revenue: { total: "$42,500", thisMonth: "$3,200", growth: "+15%" },
    activeCourses: [
      { id: 'c1', title: 'Advanced AI Architectures', enrolled: 450, rating: 4.8, revenue: '$12,400' },
      { id: 'c2', title: 'React 19 Masters', enrolled: 1200, rating: 4.9, revenue: '$24,000' },
      { id: 'c3', title: 'System Design Basics', enrolled: 850, rating: 4.7, revenue: '$6,100' }
    ],
    aiInsights: [
      { id: 1, type: "success", message: "Your 'React 19 Masters' course is trending. Consider creating a bundle with your 'System Design' course to increase AOV." },
      { id: 2, type: "warning", message: "Student completion rate for 'Advanced AI' dropped by 5%. The AI suggests adding more practical quizzes in Section 3." }
    ]
  });

  const [loading, setLoading] = useState(false);
  const [resources, setResources] = useState([]);

  const [recommendedBooks, setRecommendedBooks] = useState([
    { id: 1, title: "Mathematics Class 10 Textbook", targetClass: "Class 10", subject: "Maths" },
    { id: 2, title: "Physics Class 12 (Volume I & II)", targetClass: "Class 12", subject: "Physics" }
  ]);

  const [quizzes, setQuizzes] = useState([
    { id: 1, title: "AI Fundamentals", questionsCount: 10, targetClass: "Class 12", submissions: 24 }
  ]);

  // Attendance management states
  const [attendanceClass, setAttendanceClass] = useState('Class 10');
  const [attendanceStudents, setAttendanceStudents] = useState([
    { name: 'Elena R.', present: true },
    { name: 'David K.', present: true },
    { name: 'Alex Xu (You)', present: true },
    { name: 'Sarah M.', present: false },
    { name: 'James T.', present: true }
  ]);
  const [submittingAttendance, setSubmittingAttendance] = useState(false);
  const [notification, setNotification] = useState(null);

  const showToast = (message) => {
    setNotification(message);
    setTimeout(() => setNotification(null), 4000);
  };

  useEffect(() => {
    // Load overview statistics
    fetch('/api/faculty/overview')
      .then(res => res.json())
      .then(resData => {
        if (resData && resData.teacherInfo) {
          setData(resData);
        }
      })
      .catch(err => console.error(err));

    // Load resources
    fetch('/api/faculty/resources')
      .then(res => res.json())
      .then(resData => {
        if (resData.success) {
          setResources(resData.data);
        }
      })
      .catch(err => console.error(err));
  }, []);

  // Form toggles
  const [showResourceModal, setShowResourceModal] = useState(false);
  const [showRecomModal, setShowRecomModal] = useState(false);
  const [showQuizModal, setShowQuizModal] = useState(false);

  // Form states
  const [resTitle, setResTitle] = useState('');
  const [resType, setResType] = useState('PDF');
  const [resClass, setResClass] = useState('Class 10');

  const [bkTitle, setBkTitle] = useState('');
  const [bkClass, setBkClass] = useState('Class 10');
  const [bkSub, setBkSub] = useState('Mathematics');

  const [qzTitle, setQzTitle] = useState('');
  const [qzCount, setQzCount] = useState('10');
  const [qzClass, setQzClass] = useState('Class 10');

  const handleGoLive = () => {
    alert("📡 Creator Studio live-stream initialized successfully! Your micro-tutor broadcast is now live to all connected batches.");
  };

  const handleUploadCourse = () => {
    const title = prompt("Enter the title of your new course:");
    if (!title || !title.trim()) return;
    
    setData(prev => ({
      ...prev,
      activeCourses: [
        ...prev.activeCourses,
        {
          id: `c_${Date.now()}`,
          title: title.trim(),
          enrolled: 1,
          rating: 5.0,
          revenue: "$150"
        }
      ],
      teacherInfo: {
        ...prev.teacherInfo,
        students: prev.teacherInfo.students + 1
      }
    }));
    alert(`🎉 Course "${title}" uploaded and published to the EduVerse Marketplace successfully!`);
  };

  const handleAddResource = async (e) => {
    e.preventDefault();
    if (!resTitle.trim()) return;

    try {
      const res = await fetch('/api/faculty/resources', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title: resTitle,
          type: resType,
          targetClass: resClass
        })
      });
      const resData = await res.json();
      if (!res.ok) throw new Error(resData.message || "Failed to create resource.");
      
      setResources(prev => [resData.data, ...prev]);
      setShowResourceModal(false);
      setResTitle('');
      showToast(`Successfully uploaded resource "${resTitle}"!`);
    } catch (err) {
      showToast(err.message || "Error uploading study sheet.");
    }
  };

  const handleAddRecommendation = (e) => {
    e.preventDefault();
    if (!bkTitle.trim()) return;

    setRecommendedBooks(prev => [
      ...prev,
      {
        id: Date.now(),
        title: bkTitle,
        targetClass: bkClass,
        subject: bkSub
      }
    ]);
    setShowRecomModal(false);
    setBkTitle('');
    showToast(`Successfully recommended "${bkTitle}" to students!`);
  };

  const handleAddQuiz = (e) => {
    e.preventDefault();
    if (!qzTitle.trim()) return;

    setQuizzes(prev => [
      ...prev,
      {
        id: Date.now(),
        title: qzTitle,
        questionsCount: parseInt(qzCount) || 10,
        targetClass: qzClass,
        submissions: 0
      }
    ]);
    setShowQuizModal(false);
    setQzTitle('');
    showToast(`Interactive quiz "${qzTitle}" created!`);
  };

  const handleAttendanceChange = (index) => {
    setAttendanceStudents(prev => prev.map((s, i) => i === index ? { ...s, present: !s.present } : s));
  };

  const handleSaveAttendance = async (e) => {
    e.preventDefault();
    setSubmittingAttendance(true);
    try {
      const res = await fetch('/api/faculty/attendance', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          className: attendanceClass,
          date: new Date().toISOString().split('T')[0],
          statusList: attendanceStudents.map(s => ({ studentName: s.name, present: s.present }))
        })
      });
      const resData = await res.json();
      if (!res.ok) throw new Error(resData.message || "Failed to save attendance.");
      showToast(`Attendance sheet for ${attendanceClass} saved successfully!`);
    } catch (err) {
      showToast(err.message || "Error saving attendance.");
    } finally {
      setSubmittingAttendance(false);
    }
  };

  return (
    <div style={{ background: 'var(--bg-primary)', minHeight: '100vh', paddingBottom: '80px' }}>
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
      
      <main className="container teacher-dashboard" style={{ marginTop: '40px' }}>
        <div className="teacher-header flex-between">
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px' }}>
              <span className="badge-studio"><Sparkles size={12} /> CREATOR STUDIO</span>
            </div>
            <h1 className="gradient-text" style={{ fontSize: '2.5rem', fontWeight: 800, margin: 0 }}>Faculty Management Console</h1>
            <p style={{ color: 'var(--text-secondary)', marginTop: '4px' }}>Welcome back, {data.teacherInfo.name}. Manage your courses, track students, recommend books, and build quizzes.</p>
          </div>
          <div style={{ display: 'flex', gap: '12px' }}>
            <button className="btn-secondary" style={{ display: 'flex', gap: '8px', alignItems: 'center' }} onClick={handleGoLive}>
              <Video size={18} /> Go Live
            </button>
            <button className="btn-primary" style={{ display: 'flex', gap: '8px', alignItems: 'center' }} onClick={handleUploadCourse}>
              <UploadCloud size={18} /> Upload Course
            </button>
          </div>
        </div>

        {/* Top Metrics Row */}
        <div className="metrics-row" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '20px', marginTop: '30px' }}>
          <div className="teacher-metric-card highlight">
            <div className="teacher-metric-title">Total Earnings <DollarSign size={16} /></div>
            <div className="teacher-metric-value">{data.revenue.total}</div>
            <div style={{ color: 'var(--color-emerald)', fontSize: '0.85rem', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '4px' }}>
              <TrendingUp size={14} /> {data.revenue.growth} this month
            </div>
          </div>
          <div className="teacher-metric-card">
            <div className="teacher-metric-title">This Month <DollarSign size={16} /></div>
            <div className="teacher-metric-value">{data.revenue.thisMonth}</div>
            <div style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>Estimated payout: 1st of next month</div>
          </div>
          <div className="teacher-metric-card">
            <div className="teacher-metric-title">Total Students <Users size={16} /></div>
            <div className="teacher-metric-value">{data.teacherInfo.students.toLocaleString()}</div>
            <div style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>Across all published courses</div>
          </div>
          <div className="teacher-metric-card">
            <div className="teacher-metric-title">Avg Rating <Star size={16} /></div>
            <div className="teacher-metric-value">{data.teacherInfo.rating}</div>
            <div style={{ color: 'var(--color-emerald)', fontSize: '0.85rem' }}>Top 5% of instructors</div>
          </div>
        </div>

        {/* Daily Student Attendance Sheet Board */}
        <div className="teacher-panel" style={{ marginTop: '30px', background: 'var(--bg-secondary)', border: '1px solid var(--border-light)', borderRadius: '16px', padding: '24px' }}>
          <div className="flex-between" style={{ marginBottom: '20px' }}>
            <h2 style={{ fontSize: '1.25rem', margin: 0, display: 'flex', alignItems: 'center', gap: '8px' }}>
              <CheckSquare size={20} className="gradient-text" />
              Daily Student Attendance Board
            </h2>
            <div style={{ display: 'flex', gap: '10px' }}>
              <select className="auth-input" value={attendanceClass} onChange={e => setAttendanceClass(e.target.value)} style={{ padding: '6px 12px', fontSize: '0.85rem' }}>
                <option value="Class 10">Class 10 Physics</option>
                <option value="Class 11">Class 11 Python</option>
                <option value="Class 12">Class 12 WebDev</option>
              </select>
            </div>
          </div>

          <form onSubmit={handleSaveAttendance}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))', gap: '12px', marginBottom: '20px' }}>
              {attendanceStudents.map((s, index) => (
                <div key={index} style={{
                  padding: '12px 16px',
                  background: s.present ? 'rgba(16, 185, 129, 0.08)' : 'rgba(239, 68, 68, 0.08)',
                  border: s.present ? '1px solid rgba(16, 185, 129, 0.2)' : '1px solid rgba(239, 68, 68, 0.2)',
                  borderRadius: '10px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  cursor: 'pointer'
                }} onClick={() => handleAttendanceChange(index)}>
                  <span style={{ fontSize: '0.9rem', fontWeight: 600 }}>{s.name}</span>
                  <input type="checkbox" checked={s.present} onChange={() => {}} style={{ cursor: 'pointer' }} />
                </div>
              ))}
            </div>
            
            <button type="submit" className="btn-primary" disabled={submittingAttendance} style={{ display: 'flex', gap: '8px', alignItems: 'center', margin: '0 auto', padding: '10px 24px' }}>
              {submittingAttendance ? <Loader2 size={16} className="animate-spin" /> : <Plus size={16} />}
              {submittingAttendance ? 'Saving Sheet...' : 'Submit Attendance Sheet'}
            </button>
          </form>
        </div>

        {/* Course Catalog & Insights Row */}
        <div className="teacher-grid" style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '24px', marginTop: '30px' }}>
          {/* Active Courses Table */}
          <div className="teacher-panel">
            <h2 className="panel-title" style={{ fontSize: '1.2rem', marginBottom: '20px' }}>Your Published Courses</h2>
            <table className="course-table">
              <thead>
                <tr>
                  <th>Course Title</th>
                  <th>Enrolled</th>
                  <th>Rating</th>
                  <th>Revenue Generated</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {data.activeCourses.map(course => (
                  <tr key={course.id}>
                    <td style={{ fontWeight: 600 }}>{course.title}</td>
                    <td>{course.enrolled}</td>
                    <td><Star size={14} style={{ color: '#FCD34D', display: 'inline', marginRight: '4px' }}/> {course.rating}</td>
                    <td style={{ color: 'var(--color-emerald)', fontWeight: 600 }}>{course.revenue}</td>
                    <td><button className="btn-secondary" style={{ padding: '4px 12px', fontSize: '0.8rem' }}>Edit</button></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* AI Creator Insights */}
          <div className="teacher-panel">
            <h2 className="panel-title"><Sparkles size={20} className="gradient-text" /> AI Creator Insights</h2>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '16px', fontSize: '0.9rem' }}>
              EduVerse AI constantly analyzes your course performance to help you maximize revenue.
            </p>
            
            <div className="ai-insights-list" style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {data.aiInsights.map(insight => (
                <div key={insight.id} className={`insight-card ${insight.type}`} style={{
                  padding: '12px',
                  background: insight.type === 'warning' ? 'rgba(249, 115, 22, 0.08)' : 'rgba(16, 185, 129, 0.08)',
                  border: insight.type === 'warning' ? '1px solid rgba(249,115,22,0.2)' : '1px solid rgba(16,185,129,0.2)',
                  borderRadius: '8px',
                  display: 'flex',
                  gap: '10px'
                }}>
                  <div>{insight.type === 'warning' ? <AlertCircle size={18} color="var(--color-orange)" /> : <Sparkles size={18} color="var(--color-emerald)" />}</div>
                  <div style={{ fontSize: '0.85rem', lineHeight: 1.4, color: 'var(--text-secondary)' }}>
                    {insight.message}
                  </div>
                </div>
              ))}
            </div>
            
            <button className="btn-primary" style={{ width: '100%', marginTop: '16px' }}>Generate Marketing Draft</button>
          </div>
        </div>

        {/* Resources, Recommendations & Quizzes Split */}
        <div className="teacher-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '24px', marginTop: '30px' }}>
          
          {/* Notes and resource portal */}
          <div className="teacher-panel">
            <div className="flex-between" style={{ marginBottom: '16px' }}>
              <h3 style={{ margin: 0, fontSize: '1.1rem' }} className="flex-center gap-2">
                <FileText size={16} color="var(--color-indigo)" /> Notes & Syllabus uploads
              </h3>
              <button className="action-icon-btn" onClick={() => setShowResourceModal(true)}><Plus size={14} /></button>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {resources.map(r => (
                <div key={r.id} className="resource-item-list" style={{
                  padding: '12px', background: 'rgba(255,255,255,0.01)', border: '1px solid rgba(255,255,255,0.04)', borderRadius: '8px',
                  display: 'flex', justifyContent: 'space-between', alignItems: 'center'
                }}>
                  <div>
                    <div style={{ fontWeight: 600, fontSize: '0.85rem' }}>{r.title}</div>
                    <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{r.type} | {r.targetClass} | Listed: {r.date}</span>
                  </div>
                  <button className="action-icon-btn delete-btn" style={{ width: '24px', height: '24px' }} onClick={() => setResources(prev => prev.filter(item => item.id !== r.id))}>
                    <Trash2 size={12} />
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Book recommendation section */}
          <div className="teacher-panel">
            <div className="flex-between" style={{ marginBottom: '16px' }}>
              <h3 style={{ margin: 0, fontSize: '1.1rem' }} className="flex-center gap-2">
                <BookOpen size={16} color="var(--color-cyan)" /> Batches Recommendations
              </h3>
              <button className="action-icon-btn" onClick={() => setShowRecomModal(true)}><Plus size={14} /></button>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {recommendedBooks.map(b => (
                <div key={b.id} className="resource-item-list" style={{
                  padding: '12px', background: 'rgba(255,255,255,0.01)', border: '1px solid rgba(255,255,255,0.04)', borderRadius: '8px',
                  display: 'flex', justifyContent: 'space-between', alignItems: 'center'
                }}>
                  <div>
                    <div style={{ fontWeight: 600, fontSize: '0.85rem' }}>{b.title}</div>
                    <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Subject: {b.subject} | Recommended for {b.targetClass}</span>
                  </div>
                  <button className="action-icon-btn delete-btn" style={{ width: '24px', height: '24px' }} onClick={() => setRecommendedBooks(prev => prev.filter(item => item.id !== b.id))}>
                    <Trash2 size={12} />
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Quiz generator portal */}
          <div className="teacher-panel">
            <div className="flex-between" style={{ marginBottom: '16px' }}>
              <h3 style={{ margin: 0, fontSize: '1.1rem' }} className="flex-center gap-2">
                <CheckSquare size={16} color="var(--color-pink)" /> Quiz & Assignment builder
              </h3>
              <button className="action-icon-btn" onClick={() => setShowQuizModal(true)}><Plus size={14} /></button>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {quizzes.map(q => (
                <div key={q.id} className="resource-item-list" style={{
                  padding: '12px', background: 'rgba(255,255,255,0.01)', border: '1px solid rgba(255,255,255,0.04)', borderRadius: '8px',
                  display: 'flex', justifyContent: 'space-between', alignItems: 'center'
                }}>
                  <div>
                    <div style={{ fontWeight: 600, fontSize: '0.85rem' }}>{q.title}</div>
                    <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{q.questionsCount} Questions | {q.targetClass} | Submissions: {q.submissions}</span>
                  </div>
                  <button className="action-icon-btn delete-btn" style={{ width: '24px', height: '24px' }} onClick={() => setQuizzes(prev => prev.filter(item => item.id !== q.id))}>
                    <Trash2 size={12} />
                  </button>
                </div>
              ))}
            </div>
          </div>

        </div>

      </main>

      {/* Resource Modal */}
      {showResourceModal && (
        <div className="modal-backdrop flex-center" style={{
          position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh', background: 'rgba(0,0,0,0.8)', zIndex: 10000
        }}>
          <div className="glass-card" style={{ width: '90%', maxWidth: '400px', padding: '24px', background: 'rgba(17,22,34,0.95)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '16px' }}>
            <div className="flex-between" style={{ marginBottom: '16px' }}>
              <h3 style={{ margin: 0 }} className="gradient-text">Upload Study Notes / Syllabus PDF</h3>
              <button style={{ background: 'none', border: 'none', color: 'var(--text-secondary)' }} onClick={() => setShowResourceModal(false)}><X size={20} /></button>
            </div>
            <form onSubmit={handleAddResource} className="flex-column" style={{ gap: '12px' }}>
              <input type="text" className="auth-input" placeholder="File Name (e.g. Physics Revision Cheat-sheet)" value={resTitle} onChange={(e) => setResTitle(e.target.value)} required />
              <select className="auth-input" value={resType} onChange={(e) => setResType(e.target.value)}>
                <option value="PDF">PDF Document</option>
                <option value="Assignment">Assignment Notes</option>
                <option value="Lecture slides">Lecture Slides</option>
              </select>
              <select className="auth-input" value={resClass} onChange={(e) => setResClass(e.target.value)}>
                <option value="Class 10">Class 10</option>
                <option value="Class 11">Class 11</option>
                <option value="Class 12">Class 12</option>
              </select>
              <button type="submit" className="btn-primary" style={{ padding: '10px' }}>Upload Resource</button>
            </form>
          </div>
        </div>
      )}

      {/* Recommended Book Modal */}
      {showRecomModal && (
        <div className="modal-backdrop flex-center" style={{
          position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh', background: 'rgba(0,0,0,0.8)', zIndex: 10000
        }}>
          <div className="glass-card" style={{ width: '90%', maxWidth: '400px', padding: '24px', background: 'rgba(17,22,34,0.95)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '16px' }}>
            <div className="flex-between" style={{ marginBottom: '16px' }}>
              <h3 style={{ margin: 0 }} className="gradient-text">Recommend Books to Batches</h3>
              <button style={{ background: 'none', border: 'none', color: 'var(--text-secondary)' }} onClick={() => setShowRecomModal(false)}><X size={20} /></button>
            </div>
            <form onSubmit={handleAddRecommendation} className="flex-column" style={{ gap: '12px' }}>
              <input type="text" className="auth-input" placeholder="Book Title (e.g. Chemistry NCERT Part 1)" value={bkTitle} onChange={(e) => setBkTitle(e.target.value)} required />
              <input type="text" className="auth-input" placeholder="Subject Name (e.g. Chemistry)" value={bkSub} onChange={(e) => setBkSub(e.target.value)} required />
              <select className="auth-input" value={bkClass} onChange={(e) => setBkClass(e.target.value)}>
                <option value="Class 10">Class 10</option>
                <option value="Class 11">Class 11</option>
                <option value="Class 12">Class 12</option>
              </select>
              <button type="submit" className="btn-primary" style={{ padding: '10px' }}>Recommend Book</button>
            </form>
          </div>
        </div>
      )}

      {/* Quiz Modal */}
      {showQuizModal && (
        <div className="modal-backdrop flex-center" style={{
          position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh', background: 'rgba(0,0,0,0.8)', zIndex: 10000
        }}>
          <div className="glass-card" style={{ width: '90%', maxWidth: '400px', padding: '24px', background: 'rgba(17,22,34,0.95)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '16px' }}>
            <div className="flex-between" style={{ marginBottom: '16px' }}>
              <h3 style={{ margin: 0 }} className="gradient-text">Build Interactive Quiz</h3>
              <button style={{ background: 'none', border: 'none', color: 'var(--text-secondary)' }} onClick={() => setShowQuizModal(false)}><X size={20} /></button>
            </div>
            <form onSubmit={handleAddQuiz} className="flex-column" style={{ gap: '12px' }}>
              <input type="text" className="auth-input" placeholder="Quiz Title (e.g. Dynamic Programming Basics)" value={qzTitle} onChange={(e) => setQzTitle(e.target.value)} required />
              <input type="number" className="auth-input" placeholder="Questions Count (e.g. 10)" value={qzCount} onChange={(e) => setQzCount(e.target.value)} required />
              <select className="auth-input" value={qzClass} onChange={(e) => setQzClass(e.target.value)}>
                <option value="Class 10">Class 10</option>
                <option value="Class 11">Class 11</option>
                <option value="Class 12">Class 12</option>
              </select>
              <button type="submit" className="btn-primary" style={{ padding: '10px' }}>Generate Quiz</button>
            </form>
          </div>
        </div>
      )}

      <FloatingAIAssistant />
    </div>
  );
};

export default TeacherDashboard;
