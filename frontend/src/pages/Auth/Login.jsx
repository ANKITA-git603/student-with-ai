import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Sparkles, ArrowRight, Loader2, User, Mail, Lock, ShieldCheck, Phone, MapPin, Hash, GraduationCap } from 'lucide-react';
import './Auth.css';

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

const Login = () => {
  const [isSignUp, setIsSignUp] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('student');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [district, setDistrict] = useState('');
  const [rollNumber, setRollNumber] = useState('');
  const [course, setCourse] = useState('');
  const [institutionType, setInstitutionType] = useState('none');
  const [institutionName, setInstitutionName] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [showDropdown, setShowDropdown] = useState(false);
  const navigate = useNavigate();

  const handleAuth = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    const endpoint = isSignUp ? '/api/auth/signup' : '/api/auth/login';
    const payload = isSignUp 
      ? { 
          name, 
          email, 
          password, 
          role,
          phoneNumber,
          district,
          rollNumber: role === 'student' ? rollNumber : undefined,
          course: role === 'student' ? course : undefined,
          institutionType: role === 'student' ? institutionType : 'none',
          institutionName: role === 'student' ? institutionName : undefined
        } 
      : { email, password };

    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Authentication failed');
      }

      // Secure session storage
      localStorage.setItem('eduverse_token', data.token);
      localStorage.setItem('eduverse_user', JSON.stringify(data.user));

      // Dynamic role-based redirection
      const userRole = data.user.role;
      if (userRole === 'teacher' || userRole === 'faculty') {
        navigate('/teacher');
      } else if (userRole === 'shopkeeper') {
        navigate('/shopkeeper');
      } else if (userRole === 'school' || userRole === 'coaching' || userRole === 'principal' || userRole === 'college') {
        navigate('/school');
      } else if (userRole === 'student') {
        navigate('/student');
      } else if (userRole === 'parent') {
        navigate('/parent');
      } else if (userRole === 'gov' || userRole === 'board') {
        navigate('/gov');
      } else if (userRole === 'hod') {
        navigate('/hod');
      } else if (userRole === 'admin') {
        navigate('/school');
      } else {
        navigate('/marketplace');
      }

    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-form-container">
        <Link to="/" className="auth-logo" style={{ textDecoration: 'none' }}>
          <Sparkles size={24} className="gradient-text" />
          <span style={{ color: 'var(--text-primary)', fontWeight: 700 }}>EduVerse</span>
        </Link>

        <div className="auth-header">
          <h1 className="auth-title">{isSignUp ? 'Create your account' : 'Welcome back'}</h1>
          <p className="auth-subtitle">
            {isSignUp 
              ? 'Join the next-generation intelligent educational ecosystem.' 
              : 'Log in to your intelligent educational ecosystem.'}
          </p>
        </div>

        {error && <div className="error-message" style={{ animation: 'shake 0.3s' }}>{error}</div>}

        <form className="auth-form" onSubmit={handleAuth}>
          {isSignUp && (
            <div className="form-group">
              <label htmlFor="name">Full Name</label>
              <div style={{ position: 'relative' }}>
                <input 
                  type="text" 
                  id="name" 
                  className="auth-input" 
                  placeholder="John Doe"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  style={{ paddingLeft: '36px' }}
                  required={isSignUp}
                />
                <User size={16} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-secondary)' }} />
              </div>
            </div>
          )}

          <div className="form-group">
            <label htmlFor="email">Email address</label>
            <div style={{ position: 'relative' }}>
              <input 
                type="email" 
                id="email" 
                className="auth-input" 
                placeholder="name@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                style={{ paddingLeft: '36px' }}
                required
              />
              <Mail size={16} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-secondary)' }} />
            </div>
          </div>

          <div className="form-group">
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <label htmlFor="password">Password</label>
              {!isSignUp && (
                <a href="#" style={{ fontSize: '0.85rem', color: 'var(--color-indigo)', textDecoration: 'none' }}>Forgot password?</a>
              )}
            </div>
            <div style={{ position: 'relative' }}>
              <input 
                type="password" 
                id="password" 
                className="auth-input" 
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                style={{ paddingLeft: '36px' }}
                required
              />
              <Lock size={16} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-secondary)' }} />
            </div>
          </div>

          {isSignUp && (
            <>
              <div className="form-group">
                <label htmlFor="role">Select Account Type</label>
                <div style={{ position: 'relative' }}>
                  <select 
                    id="role" 
                    className="auth-input" 
                    value={role} 
                    onChange={(e) => setRole(e.target.value)}
                    style={{ paddingLeft: '36px', appearance: 'none', cursor: 'pointer' }}
                  >
                    <option value="student">Student Account</option>
                    <option value="teacher">Educator / Teacher Account</option>
                    <option value="parent">Parent Account</option>
                    <option value="school">School / Campus Account</option>
                    <option value="coaching">Coaching Center Account</option>
                    <option value="college">College / University Account</option>
                    <option value="hod">HOD (Head of Department)</option>
                    <option value="principal">Principal Account</option>
                    <option value="librarian">Librarian Account</option>
                    <option value="shopkeeper">Shopkeeper / Book Seller Account</option>
                    <option value="gov">Government Official</option>
                    <option value="board">Education Board Representative</option>
                    <option value="admin">Platform Admin Account</option>
                  </select>
                  <ShieldCheck size={16} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-secondary)' }} />
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="phoneNumber">Phone Number</label>
                <div style={{ position: 'relative' }}>
                  <input 
                    type="tel" 
                    id="phoneNumber" 
                    className="auth-input" 
                    placeholder="98XXXXXXXX"
                    value={phoneNumber}
                    onChange={(e) => setPhoneNumber(e.target.value.replace(/\D/g, '').slice(0, 10))}
                    style={{ paddingLeft: '36px' }}
                    required
                  />
                  <Phone size={16} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-secondary)' }} />
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="district">Select District (MP)</label>
                <div style={{ position: 'relative' }}>
                  <select 
                    id="district" 
                    className="auth-input" 
                    value={district} 
                    onChange={(e) => setDistrict(e.target.value)}
                    style={{ paddingLeft: '36px', appearance: 'none', cursor: 'pointer' }}
                    required
                  >
                    <option value="">-- Choose District --</option>
                    {MP_DISTRICTS.map(dist => (
                      <option key={dist} value={dist}>{dist}</option>
                    ))}
                  </select>
                  <MapPin size={16} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-secondary)' }} />
                </div>
              </div>

              {role === 'student' && (
                <>
                  <div className="form-group">
                    <label htmlFor="rollNumber">Roll Number</label>
                    <div style={{ position: 'relative' }}>
                      <input 
                        type="text" 
                        id="rollNumber" 
                        className="auth-input" 
                        placeholder="e.g. 0101CS201020"
                        value={rollNumber}
                        onChange={(e) => setRollNumber(e.target.value)}
                        style={{ paddingLeft: '36px' }}
                        required
                      />
                      <Hash size={16} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-secondary)' }} />
                    </div>
                  </div>

                  <div className="form-group">
                    <label htmlFor="course">Course</label>
                    <div style={{ position: 'relative' }}>
                      <input 
                        type="text" 
                        id="course" 
                        className="auth-input" 
                        placeholder="e.g. B.Tech Computer Science / Class 12"
                        value={course}
                        onChange={(e) => setCourse(e.target.value)}
                        style={{ paddingLeft: '36px' }}
                        required
                      />
                      <GraduationCap size={16} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-secondary)' }} />
                    </div>
                  </div>

                  <div className="form-group">
                    <label htmlFor="institutionType">Institution Affiliation</label>
                    <div style={{ position: 'relative' }}>
                      <select 
                        id="institutionType" 
                        className="auth-input" 
                        value={institutionType} 
                        onChange={(e) => {
                          setInstitutionType(e.target.value);
                          setInstitutionName('');
                          setSearchTerm('');
                        }}
                        style={{ paddingLeft: '36px', appearance: 'none', cursor: 'pointer' }}
                      >
                        <option value="none">Independent / None</option>
                        <option value="school">School</option>
                        <option value="college">College</option>
                        <option value="coaching">Coaching Center</option>
                      </select>
                      <ShieldCheck size={16} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-secondary)' }} />
                    </div>
                  </div>

                  {institutionType !== 'none' && (
                    <div className="form-group" style={{ position: 'relative' }}>
                      <label htmlFor="institutionSearch">Select MP {institutionType.charAt(0).toUpperCase() + institutionType.slice(1)}</label>
                      <div style={{ position: 'relative' }}>
                        <input 
                          type="text" 
                          id="institutionSearch" 
                          className="auth-input" 
                          placeholder={`Type to search MP ${institutionType}...`}
                          value={institutionName || searchTerm}
                          onChange={(e) => {
                            setSearchTerm(e.target.value);
                            setInstitutionName('');
                            setShowDropdown(true);
                          }}
                          onFocus={() => setShowDropdown(true)}
                          style={{ paddingLeft: '36px' }}
                          required
                        />
                        <Sparkles size={16} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-secondary)' }} />
                      </div>
                      
                      {showDropdown && searchTerm.trim() && !institutionName && (
                        <div style={{
                          position: 'absolute',
                          top: '100%', left: 0, right: 0,
                          background: 'rgba(17, 22, 34, 0.98)',
                          border: '1px solid rgba(255, 255, 255, 0.12)',
                          borderRadius: '8px',
                          boxShadow: '0 12px 32px rgba(0,0,0,0.5)',
                          zIndex: 1000,
                          maxHeight: '180px',
                          overflowY: 'auto',
                          marginTop: '4px',
                          padding: '6px'
                        }}>
                          {MP_INSTITUTIONS[institutionType]
                            .filter(inst => inst.toLowerCase().includes(searchTerm.toLowerCase()))
                            .map((inst, idx) => (
                              <div 
                                key={idx} 
                                style={{
                                  padding: '8px 12px',
                                  fontSize: '0.9rem',
                                  color: 'var(--text-secondary)',
                                  cursor: 'pointer',
                                  borderRadius: '6px',
                                  transition: 'background 0.2s',
                                  textAlign: 'left'
                                }}
                                onMouseDown={() => {
                                  setInstitutionName(inst);
                                  setSearchTerm('');
                                  setShowDropdown(false);
                                }}
                                onMouseEnter={(e) => e.target.style.background = 'rgba(255,255,255,0.05)'}
                                onMouseLeave={(e) => e.target.style.background = 'none'}
                              >
                                {inst}
                              </div>
                            ))}
                          {MP_INSTITUTIONS[institutionType].filter(inst => inst.toLowerCase().includes(searchTerm.toLowerCase())).length === 0 && (
                            <div style={{ padding: '8px', color: 'var(--text-muted)', fontSize: '0.85rem' }}>No matching institutions found</div>
                          )}
                        </div>
                      )}
                    </div>
                  )}
                </>
              )}
            </>
          )}

          <button type="submit" className="auth-btn" disabled={loading} style={{ cursor: 'pointer' }}>
            {loading ? (
              <Loader2 size={18} className="animate-spin" style={{ animation: 'spin 1s linear infinite' }} />
            ) : (
              isSignUp ? 'Create Account' : 'Sign in'
            )}
            {!loading && <ArrowRight size={18} />}
          </button>
        </form>

        <div className="auth-divider">or continue with</div>

        <button type="button" className="social-btn" style={{ cursor: 'pointer' }}>
          GitHub Credentials
        </button>

        <p style={{ textAlign: 'center', marginTop: '24px', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
          {isSignUp ? 'Already have an account?' : "Don't have an account?"}{' '}
          <button 
            type="button" 
            style={{ 
              background: 'none', 
              border: 'none', 
              color: 'var(--color-indigo)', 
              fontWeight: 600, 
              cursor: 'pointer',
              textDecoration: 'underline',
              padding: 0
            }}
            onClick={() => {
              setIsSignUp(!isSignUp);
              setError('');
            }}
          >
            {isSignUp ? 'Sign in' : 'Sign up'}
          </button>
        </p>
      </div>

      <div className="auth-visual">
        <div className="floating-auth-orb"></div>
        <div style={{ position: 'relative', zIndex: 1, textAlign: 'center', padding: '40px' }}>
          <h2 style={{ fontSize: '2.5rem', marginBottom: '16px', fontWeight: 800 }}>
            {isSignUp ? 'Empower your' : 'Unlock your'}<br />
            <span className="gradient-text">{isSignUp ? 'educational journey.' : 'potential.'}</span>
          </h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem', maxWidth: '400px', margin: '0 auto' }}>
            Join thousands of students, teachers, and institutions building the future of AI-driven education.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;

