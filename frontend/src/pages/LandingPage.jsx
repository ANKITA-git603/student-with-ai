import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  Sparkles, Brain, Rocket, BookOpen, ArrowRight, ShieldCheck, 
  Terminal, Users, GraduationCap, ChevronRight, CheckCircle2, Award
} from 'lucide-react';
import './LandingPage.css';

const LandingPage = () => {
  const [activeTabRole, setActiveTabRole] = useState('student');

  const roleDetails = {
    student: {
      title: "Elevate Your Learning Quotient",
      desc: "Instant AI doubt solving, private coding playground sandbox, career path visualizer, and custom recommendation library lists.",
      badge: "Student Hub",
      linkText: "Enter Student Space",
      href: "/login"
    },
    teacher: {
      title: "Empower Your Teaching Canvas",
      desc: "Manage class syllabus schedules, upload assignments, monitor student attendance, and configure curriculum suggestions.",
      badge: "Educator Board",
      linkText: "Access Creator Studio",
      href: "/login"
    },
    hod: {
      title: "Unify Your Department Analytics",
      desc: "Audit faculty loads, review GPAs, oversee resource distributions, and review security access logs from a single dashboard.",
      badge: "HOD Panel",
      linkText: "Control Department",
      href: "/login"
    },
    gov: {
      title: "Authorize State Scholarships",
      desc: "Verify institutional accreditations, issue educational directives, and evaluate scholarship applications in real-time.",
      badge: "Government Console",
      linkText: "Authorize Portals",
      href: "/login"
    }
  };

  return (
    <div className="landing-page-wrapper">
      {/* Dynamic Cosmic Background */}
      <div className="cosmic-mesh"></div>
      <div className="radial-spotlight"></div>

      {/* Modern Sticky Navigation */}
      <nav className="landing-nav-header glass-card">
        <div className="nav-container flex-between">
          <div className="logo-section">
            <div className="logo-glow-icon">
              <Sparkles size={18} />
            </div>
            <span className="logo-brand">Edu<span className="gradient-text">Verse</span></span>
          </div>

          <div className="nav-navigation-links">
            <Link to="/marketplace" className="landing-nav-link">Book Library</Link>
            <Link to="/community" className="landing-nav-link">Pomodoro Cohorts</Link>
            <Link to="/login" className="landing-nav-link secondary-cta">Sign In</Link>
            <Link to="/login" className="btn-primary start-cta-btn flex-center">
              Get Started <ChevronRight size={14} />
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Spotlight Header */}
      <header className="hero-spotlight-zone container flex-column flex-center">
        <div className="hero-system-status-pill animate-fade-in">
          <Sparkles size={12} color="var(--color-cyan)" />
          <span>EduVerse Intelligent System 2.0 is Live</span>
        </div>

        <h1 className="hero-heavy-title">
          The Intelligent Operating System for <br />
          <span className="gradient-text animated-gradient">Modern Education.</span>
        </h1>

        <p className="hero-descriptor-text">
          A unified ecosystem connecting students, educators, HODs, and state departments. Experience AI tutoring, instant IDE compilation, and comprehensive book distribution with Razorpay secure purchases.
        </p>

        <div className="hero-button-actions flex-center">
          <Link to="/login" className="btn-primary hero-btn flex-center" style={{ gap: '10px' }}>
            Initialize AI Study Console <Rocket size={18} />
          </Link>
          <Link to="/marketplace" className="btn-secondary hero-btn flex-center" style={{ gap: '10px' }}>
            Search Book Marketplace <BookOpen size={18} />
          </Link>
        </div>
      </header>

      {/* Telemetry Stats Grid */}
      <section className="telemetry-bar container">
        <div className="telemetry-grid glass-card">
          <div className="telemetry-item">
            <span className="telemetry-number gradient-text">50+</span>
            <span className="telemetry-label">Curriculum Books</span>
          </div>
          <div className="telemetry-item border-left">
            <span className="telemetry-number gradient-text">12</span>
            <span className="telemetry-label">Institutional Roles</span>
          </div>
          <div className="telemetry-item border-left">
            <span className="telemetry-number gradient-text">24/7</span>
            <span className="telemetry-label">AI Doubt Responding</span>
          </div>
          <div className="telemetry-item border-left">
            <span className="telemetry-number gradient-text">99.9%</span>
            <span className="telemetry-label">Verified Transactions</span>
          </div>
        </div>
      </section>

      {/* Interactive Role Routing Hub */}
      <section className="role-routing-hub container">
        <div className="section-title-wrap text-center flex-column flex-center">
          <span className="section-badge">PORTAL ECOSYSTEMS</span>
          <h2>Unified Role Orchestration</h2>
          <p>Click below to preview dashboards custom-tailored for each institutional user type.</p>
        </div>

        <div className="tab-layout glass-card">
          <div className="tabs-header">
            {Object.keys(roleDetails).map(roleKey => (
              <button 
                key={roleKey}
                className={`tab-selector-btn ${activeTabRole === roleKey ? 'active' : ''}`}
                onClick={() => setActiveTabRole(roleKey)}
              >
                {roleKey.toUpperCase()}
              </button>
            ))}
          </div>

          <div className="tab-body flex-between">
            <div className="tab-content-info flex-column">
              <span className="tab-badge-pill">{roleDetails[activeTabRole].badge}</span>
              <h3>{roleDetails[activeTabRole].title}</h3>
              <p>{roleDetails[activeTabRole].desc}</p>
              
              <Link to={roleDetails[activeTabRole].href} className="btn-primary tab-cta-btn flex-center" style={{ gap: '8px', width: 'fit-content', marginTop: '14px' }}>
                {roleDetails[activeTabRole].linkText} <ArrowRight size={16} />
              </Link>
            </div>

            <div className="tab-visual-mockup glass-panel flex-column">
              <div className="mockup-header-dots flex-center">
                <span className="dot red"></span>
                <span className="dot yellow"></span>
                <span className="dot green"></span>
                <span className="mockup-tab-title">{activeTabRole.toUpperCase()} PANEL CONTROL</span>
              </div>
              <div className="mockup-inner-body flex-column" style={{ gap: '10px', padding: '16px' }}>
                <div className="mockup-skeleton-line title"></div>
                <div className="mockup-skeleton-line text"></div>
                <div className="mockup-skeleton-line text-short"></div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px', marginTop: '6px' }}>
                  <div className="mockup-card-block"></div>
                  <div className="mockup-card-block"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Showcase Section */}
      <section className="features-grid-showcase container">
        <div className="feature-show-card glass-card">
          <div className="show-icon-wrap indigo">
            <Brain size={20} />
          </div>
          <h4>Integrated Compiler Sandbox</h4>
          <p>Run, debug, and trace code in multiple languages directly inside the student workspace, coupled with real-time AI mentoring suggestions.</p>
        </div>

        <div className="feature-show-card glass-card">
          <div className="show-icon-wrap pink">
            <Users size={20} />
          </div>
          <h4>Study Room Pomodoros</h4>
          <p>Collaborate in study cohorts, compete in gamified XP leaderboards, and enter live workspace chat channels to solve assignments with peers.</p>
        </div>

        <div className="feature-show-card glass-card">
          <div className="show-icon-wrap cyan">
            <BookOpen size={20} />
          </div>
          <h4>Curriculum Bookstore</h4>
          <p>Purchase books across 8 distinct categories, manage your cart or wishlist, and secure checkout sessions with seamless Razorpay integration.</p>
        </div>
      </section>

      {/* Modern Footer */}
      <footer className="landing-footer container flex-between">
        <div style={{ display: 'flex', gap: '6px', alignItems: 'center' }}>
          <ShieldCheck size={14} color="var(--color-indigo)" />
          <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>© 2026 EduVerse AI. ISO-27001 Secure Platform.</span>
        </div>
        <div className="footer-links" style={{ display: 'flex', gap: '14px', fontSize: '0.8rem' }}>
          <a href="#" className="landing-nav-link">Privacy Policy</a>
          <a href="#" className="landing-nav-link">Terms of Service</a>
          <a href="#" className="landing-nav-link">Support</a>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
