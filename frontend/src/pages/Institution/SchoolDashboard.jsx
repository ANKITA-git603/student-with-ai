import React, { useState, useEffect } from 'react';
import Navbar from '../../components/layout/Navbar';
import FloatingAIAssistant from '../../components/ai/FloatingAIAssistant';
import { 
  School, Users, Calendar, BookOpen, UserPlus, Plus, 
  UploadCloud, Award, GraduationCap, Compass, FileText, CheckCircle, 
  Trash2, AlertTriangle, Sparkles, X, ChevronRight 
} from 'lucide-react';
import './SchoolDashboard.css';

const SchoolDashboard = () => {
  const [classes, setClasses] = useState([
    { id: 1, name: 'Class 10 Math & Science', studentsCount: 42, teacher: 'Dr. Sarah Chen', syllabus: 'NCERT Term 1 Board Prep', recommendedBooks: ["Mathematics Class 10 Textbook", "Chemistry NCERT Part 1"] },
    { id: 2, name: 'Class 12 Physics Core', studentsCount: 38, teacher: 'Dr. Sarah Chen', syllabus: 'SL Arora Mechanics & Optics', recommendedBooks: ["Physics Class 12 (Volume I & II)"] },
    { id: 3, name: 'Class 9 Integrated Sciences', studentsCount: 45, teacher: 'Prof. Lakhmir Singh', syllabus: 'CBSE Term 1 Syllabus', recommendedBooks: ["Science & Technology - Class 9"] },
    { id: 4, name: 'Class 7 Humanities', studentsCount: 30, teacher: 'Standard Stationers Teacher', syllabus: ' honeycomb English term 1', recommendedBooks: ["Honeycomb English Textbook - Class 7"] }
  ]);

  const [teachers, setTeachers] = useState([
    { id: 1, name: 'Dr. Sarah Chen', subject: 'Mathematics / Physics', status: 'Active', classesCount: 3 },
    { id: 2, name: 'Prof. Lakhmir Singh', subject: 'Natural Sciences', status: 'Active', classesCount: 2 },
    { id: 3, name: 'Mrs. Ankita Gupta', subject: 'Computer Science', status: 'Active', classesCount: 4 }
  ]);

  const [booksCatalog, setBooksCatalog] = useState([]);
  const [showAddClass, setShowAddClass] = useState(false);
  const [showAddTeacher, setShowAddTeacher] = useState(false);
  const [notification, setNotification] = useState(null);

  // Form State
  const [newClassName, setNewClassName] = useState('');
  const [newClassSyllabus, setNewClassSyllabus] = useState('');
  const [newClassTeacher, setNewClassTeacher] = useState('Dr. Sarah Chen');
  const [newClassBooks, setNewClassBooks] = useState('');

  const [newTeacherName, setNewTeacherName] = useState('');
  const [newTeacherSubject, setNewTeacherSubject] = useState('');

  const showToast = (message) => {
    setNotification(message);
    setTimeout(() => setNotification(null), 4000);
  };

  useEffect(() => {
    // Fetch classes
    fetch('/api/classes')
      .then(res => res.json())
      .then(data => {
        if (data) setClasses(data);
      })
      .catch(err => console.error("Error loading classes:", err));

    // Fetch teachers
    fetch('/api/hod/teachers')
      .then(res => res.json())
      .then(resData => {
        if (resData.success) setTeachers(resData.data);
      })
      .catch(err => console.error("Error loading teachers:", err));

    // Fetch books
    fetch('/api/books')
      .then(res => res.json())
      .then(data => setBooksCatalog(data))
      .catch(err => console.error("Error loading books:", err));
  }, []);

  const handleAddClass = async (e) => {
    e.preventDefault();
    if (!newClassName.trim() || !newClassSyllabus.trim()) {
      showToast("Class name and Syllabus are required.");
      return;
    }

    const parsedBooks = newClassBooks 
      ? newClassBooks.split(',').map(b => b.trim()) 
      : [];

    try {
      const res = await fetch('/api/classes', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: newClassName,
          teacher: newClassTeacher,
          syllabus: newClassSyllabus,
          recommendedBooks: parsedBooks
        })
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Failed to create class.");

      setClasses(prev => [data, ...prev]);
      setShowAddClass(false);
      setNewClassName('');
      setNewClassSyllabus('');
      setNewClassBooks('');
      showToast(`Successfully created "${newClassName}" and updated recommendations!`);
    } catch (err) {
      showToast(err.message || "Failed to create class registry.");
    }
  };

  const handleAddTeacher = async (e) => {
    e.preventDefault();
    if (!newTeacherName.trim() || !newTeacherSubject.trim()) {
      showToast("Teacher name and Subject expertise are required.");
      return;
    }

    try {
      const email = `${newTeacherName.toLowerCase().replace(/\s+/g, '')}_${Date.now().toString().slice(-4)}@eduverse.ai`;
      const res = await fetch('/api/auth/signup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: newTeacherName,
          email,
          password: 'password123', // Default credential
          role: 'teacher',
          subjectExpertise: newTeacherSubject
        })
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Failed to register teacher.");

      setTeachers(prev => [...prev, {
        _id: data.user.id || data.user._id,
        name: newTeacherName,
        subjectExpertise: newTeacherSubject,
        verificationStatus: 'Verified',
        assignedClasses: ['Class 10']
      }]);
      setShowAddTeacher(false);
      setNewTeacherName('');
      setNewTeacherSubject('');
      showToast(`Instructor ${newTeacherName} successfully registered! Temp Login: ${email} / password123`);
    } catch (err) {
      showToast(err.message || "Failed to register educator.");
    }
  };

  const handleDeleteClass = async (id) => {
    if (window.confirm("Remove this class classification?")) {
      try {
        const res = await fetch(`/api/classes/${id}`, {
          method: 'DELETE'
        });
        if (res.ok) {
          setClasses(prev => prev.filter(c => c._id !== id && c.id !== id));
          showToast("Class registry deleted successfully.");
        } else {
          showToast("Failed to delete class registry from server.");
        }
      } catch (err) {
        console.error(err);
        showToast("Network error deleting class registry.");
      }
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

      <main className="container school-dashboard" style={{ marginTop: '40px' }}>
        
        {/* Header */}
        <div className="flex-between dashboard-header">
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px' }}>
              <span className="badge-school"><GraduationCap size={12} /> CAMPUS ADMINISTRATION CONSOLE</span>
            </div>
            <h1 className="gradient-text" style={{ fontSize: '2.5rem', fontWeight: 800, margin: 0 }}>
              Institutional Management ERP
            </h1>
            <p style={{ color: 'var(--text-secondary)', marginTop: '4px' }}>
              Control class syllabi, audit curriculum, assign recommended publications, and manage certified instructors.
            </p>
          </div>
          <div style={{ display: 'flex', gap: '12px' }}>
            <button className="btn-secondary flex-center" style={{ gap: '6px' }} onClick={() => setShowAddTeacher(true)}>
              <UserPlus size={16} /> Register Teacher
            </button>
            <button className="btn-primary flex-center" style={{ gap: '6px' }} onClick={() => setShowAddClass(true)}>
              <Plus size={16} /> Create Class Registry
            </button>
          </div>
        </div>

        {/* Analytics row */}
        <div className="analytics-school-grid">
          <div className="glass-card stat-item">
            <div className="stat-icon-wrap" style={{ background: 'rgba(79, 70, 229, 0.1)', color: 'var(--color-indigo)' }}>
              <Users size={20} />
            </div>
            <div>
              <div className="stat-label">Total Student Enrolled</div>
              <div className="stat-value">163 students</div>
            </div>
          </div>
          
          <div className="glass-card stat-item">
            <div className="stat-icon-wrap" style={{ background: 'rgba(6, 182, 212, 0.1)', color: 'var(--color-cyan)' }}>
              <BookOpen size={20} />
            </div>
            <div>
              <div className="stat-label">Recommended Textbooks</div>
              <div className="stat-value">{classes.reduce((acc, curr) => acc + curr.recommendedBooks.length, 0)} books</div>
            </div>
          </div>

          <div className="glass-card stat-item">
            <div className="stat-icon-wrap" style={{ background: 'rgba(236, 72, 153, 0.1)', color: 'var(--color-pink)' }}>
              <Award size={20} />
            </div>
            <div>
              <div className="stat-label">Academic Health Rating</div>
              <div className="stat-value">98.2% A+</div>
            </div>
          </div>
        </div>

        {/* School Main split panel */}
        <div className="school-main-grid">
          
          {/* Section 1: Class management & Syllabus */}
          <div className="glass-card module-panel">
            <div className="flex-between" style={{ marginBottom: '20px' }}>
              <h2 style={{ fontSize: '1.2rem', margin: 0 }} className="flex-center gap-2">
                <School size={18} className="gradient-text" /> Curriculum & School Recommendations
              </h2>
              <span className="badge-class">{classes.length} Classes Registered</span>
            </div>

            <div className="classes-list-box">
              {classes.map(c => (
                <div key={c._id || c.id} className="class-registry-card glass-panel">
                  <div className="flex-between" style={{ borderBottom: '1px solid rgba(255,255,255,0.05)', paddingBottom: '12px', marginBottom: '12px' }}>
                    <div>
                      <h3 style={{ fontSize: '1.1rem', margin: 0, fontWeight: 700, color: 'var(--text-primary)' }}>{c.name}</h3>
                      <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Class Strength: {c.studentsCount} students | Tutor: {c.teacher}</span>
                    </div>
                    <button className="action-icon-btn delete-btn" title="Remove Class" onClick={() => handleDeleteClass(c._id || c.id)}>
                      <Trash2 size={14} />
                    </button>
                  </div>

                  <div className="details-registry">
                    <div style={{ marginBottom: '10px' }}>
                      <strong style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', display: 'block', marginBottom: '4px' }}>Active Syllabus</strong>
                      <div className="flex-center" style={{ justifyContent: 'flex-start', gap: '8px', background: 'rgba(255,255,255,0.02)', padding: '6px 12px', borderRadius: '6px', fontSize: '0.85rem' }}>
                        <FileText size={14} color="var(--color-indigo)" />
                        <span>{c.syllabus}</span>
                      </div>
                    </div>

                    <div>
                      <strong style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', display: 'block', marginBottom: '4px' }}>Recommended Books</strong>
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                        {c.recommendedBooks.map((b, idx) => (
                          <span key={idx} className="recommended-tag-pill">
                            <CheckCircle size={10} style={{ marginRight: '4px' }} /> {b}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Section 2: Teacher Board */}
          <div className="glass-card module-panel">
            <div className="flex-between" style={{ marginBottom: '20px' }}>
              <h2 style={{ fontSize: '1.2rem', margin: 0 }} className="flex-center gap-2">
                <Users size={18} className="gradient-text" /> Faculty Staff Registry
              </h2>
              <button 
                style={{ background: 'none', border: 'none', color: 'var(--color-indigo)', fontSize: '0.85rem', fontWeight: 600, cursor: 'pointer' }}
                onClick={() => setShowAddTeacher(true)}
              >
                + Register
              </button>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              {teachers.map(t => (
                <div key={t._id || t.id} className="teacher-staff-card">
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: 'linear-gradient(135deg, var(--color-indigo), var(--color-pink))', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold' }}>
                      {t.name ? t.name.charAt(0) : 'T'}
                    </div>
                    <div>
                      <div style={{ fontWeight: 700, fontSize: '0.9rem' }}>{t.name}</div>
                      <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{t.subjectExpertise || t.subject || 'Educator'}</div>
                    </div>
                  </div>

                  <div style={{ textAlign: 'right' }}>
                    <div style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--color-emerald)' }}>{t.verificationStatus || 'Active'}</div>
                    <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>{(t.assignedClasses && t.assignedClasses.length) || 1} Classes Assigned</span>
                  </div>
                </div>
              ))}
            </div>

            <div className="ai-school-insights" style={{ marginTop: '24px', padding: '16px', background: 'rgba(79, 70, 229, 0.05)', border: '1px solid rgba(79,70,229,0.2)', borderRadius: '12px' }}>
              <h4 style={{ margin: '0 0 6px 0', fontSize: '0.9rem', display: 'flex', alignItems: 'center', gap: '6px' }} className="gradient-text">
                <Sparkles size={14} /> AI Campus Resource Audit
              </h4>
              <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-muted)', lineHeight: 1.4 }}>
                Academic health indicates high curriculum alignment! Science Classes show 100% textbook matching with NCERT 2026 syllabus updates.
              </p>
            </div>
          </div>
        </div>

      </main>

      {/* Add Class Modal */}
      {showAddClass && (
        <div className="modal-backdrop flex-center" style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '100vw',
          height: '100vh',
          background: 'rgba(0, 0, 0, 0.8)',
          backdropFilter: 'blur(10px)',
          zIndex: 10000
        }}>
          <div className="glass-card" style={{
            width: '90%',
            maxWidth: '500px',
            background: 'rgba(17, 22, 34, 0.95)',
            border: '1px solid rgba(255, 255, 255, 0.1)',
            borderRadius: '16px',
            padding: '24px',
            position: 'relative'
          }}>
            <button style={{ position: 'absolute', top: '16px', right: '16px', background: 'none', border: 'none', color: 'var(--text-secondary)', cursor: 'pointer' }} onClick={() => setShowAddClass(false)}>
              <X size={20} />
            </button>

            <h2 className="gradient-text" style={{ fontSize: '1.5rem', fontWeight: 800, marginBottom: '6px' }}>Create Class Classification</h2>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', marginBottom: '20px' }}>Register a grade class and recommendation layout for book cataloging.</p>

            <form onSubmit={handleAddClass} className="flex-column" style={{ gap: '14px' }}>
              <div className="form-group flex-column" style={{ gap: '6px' }}>
                <label style={{ fontSize: '0.8rem', fontWeight: 600 }}>Class Name / Grade Level</label>
                <input 
                  type="text" 
                  className="auth-input" 
                  placeholder="e.g. Class 10 Physics Prep"
                  value={newClassName}
                  onChange={(e) => setNewClassName(e.target.value)}
                  required
                />
              </div>

              <div className="form-group flex-column" style={{ gap: '6px' }}>
                <label style={{ fontSize: '0.8rem', fontWeight: 600 }}>Curriculum / Syllabus Title</label>
                <input 
                  type="text" 
                  className="auth-input" 
                  placeholder="NCERT Physics Board Syllabus"
                  value={newClassSyllabus}
                  onChange={(e) => setNewClassSyllabus(e.target.value)}
                  required
                />
              </div>

              <div className="form-group flex-column" style={{ gap: '6px' }}>
                <label style={{ fontSize: '0.8rem', fontWeight: 600 }}>Select Class Teacher</label>
                <select 
                  className="auth-input"
                  value={newClassTeacher}
                  onChange={(e) => setNewClassTeacher(e.target.value)}
                >
                  {teachers.map((t, idx) => <option key={t._id || t.id || idx} value={t.name}>{t.name}</option>)}
                </select>
              </div>

              <div className="form-group flex-column" style={{ gap: '6px' }}>
                <label style={{ fontSize: '0.8rem', fontWeight: 600 }}>Recommended Books (Comma Separated)</label>
                <input 
                  type="text" 
                  className="auth-input" 
                  placeholder="Mathematics Class 10 Textbook, Chemistry NCERT Part 1"
                  value={newClassBooks}
                  onChange={(e) => setNewClassBooks(e.target.value)}
                />
              </div>

              <button type="submit" className="btn-primary" style={{ marginTop: '10px', padding: '12px' }}>
                Create Class and List Recoms
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Add Teacher Modal */}
      {showAddTeacher && (
        <div className="modal-backdrop flex-center" style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '100vw',
          height: '100vh',
          background: 'rgba(0, 0, 0, 0.8)',
          backdropFilter: 'blur(10px)',
          zIndex: 10000
        }}>
          <div className="glass-card" style={{
            width: '90%',
            maxWidth: '450px',
            background: 'rgba(17, 22, 34, 0.95)',
            border: '1px solid rgba(255, 255, 255, 0.1)',
            borderRadius: '16px',
            padding: '24px',
            position: 'relative'
          }}>
            <button style={{ position: 'absolute', top: '16px', right: '16px', background: 'none', border: 'none', color: 'var(--text-secondary)', cursor: 'pointer' }} onClick={() => setShowAddTeacher(false)}>
              <X size={20} />
            </button>

            <h2 className="gradient-text" style={{ fontSize: '1.5rem', fontWeight: 800, marginBottom: '6px' }}>Register certified Educator</h2>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', marginBottom: '20px' }}>Add a new instructor to the campus directory board.</p>

            <form onSubmit={handleAddTeacher} className="flex-column" style={{ gap: '14px' }}>
              <div className="form-group flex-column" style={{ gap: '6px' }}>
                <label style={{ fontSize: '0.8rem', fontWeight: 600 }}>Educator Full Name</label>
                <input 
                  type="text" 
                  className="auth-input" 
                  placeholder="e.g. Mrs. Ankita Gupta"
                  value={newTeacherName}
                  onChange={(e) => setNewTeacherName(e.target.value)}
                  required
                />
              </div>

              <div className="form-group flex-column" style={{ gap: '6px' }}>
                <label style={{ fontSize: '0.8rem', fontWeight: 600 }}>Subject Expertise</label>
                <input 
                  type="text" 
                  className="auth-input" 
                  placeholder="e.g. Advanced Chemistry / Maths"
                  value={newTeacherSubject}
                  onChange={(e) => setNewTeacherSubject(e.target.value)}
                  required
                />
              </div>

              <button type="submit" className="btn-primary" style={{ marginTop: '10px', padding: '12px' }}>
                Register Educator
              </button>
            </form>
          </div>
        </div>
      )}

      <FloatingAIAssistant />
    </div>
  );
};

export default SchoolDashboard;
