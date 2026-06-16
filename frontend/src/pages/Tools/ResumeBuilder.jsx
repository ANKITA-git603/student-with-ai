import React, { useState, useEffect } from 'react';
import Navbar from '../../components/layout/Navbar';
import FloatingAIAssistant from '../../components/ai/FloatingAIAssistant';
import { Sparkles, Download, CheckCircle2, Wand2, Loader2, RefreshCw } from 'lucide-react';
import './ResumeBuilder.css';

const ResumeBuilder = () => {
  const [resumeData, setResumeData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isGenerating, setIsGenerating] = useState(false);
  const [aiFeedback, setAiFeedback] = useState(null);

  // Fetch initial raw data
  useEffect(() => {
    fetch('/api/resume/data')
      .then(res => res.json())
      .then(data => {
        setResumeData(data);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  const handleGenerate = async () => {
    setIsGenerating(true);
    try {
      const response = await fetch('/api/resume/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ resumeData })
      });
      const data = await response.json();
      setAiFeedback(data);
    } catch (err) {
      console.error(err);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleSyncCodingHub = async () => {
    try {
      const res = await fetch('/api/student/analytics');
      const data = await res.json();
      if (data && data.strongTopics) {
        const mergedSkills = Array.from(new Set([...(resumeData?.skills || []), ...data.strongTopics]));
        setResumeData(prev => ({
          ...prev,
          skills: mergedSkills
        }));
        alert("✨ Synced mastered technologies and DSA skill sets from your Coding Hub progress!");
      }
    } catch (err) {
      console.error("Sync failed", err);
      alert("Failed to synchronize with Coding Hub.");
    }
  };

  const handleExportPDF = () => {
    alert("📄 ATS Optimization Complete! Initiating clean print framework to download A4 resume layout.");
    window.print();
  };

  const handleInputChange = (e, field) => {
    setResumeData(prev => ({
      ...prev,
      personalInfo: {
        ...prev.personalInfo,
        [field]: e.target.value
      }
    }));
  };

  if (loading) {
    return (
      <div style={{ background: 'var(--bg-primary)', height: '100vh', display: 'flex', flexDirection: 'column' }}>
        <Navbar />
        <div className="flex-center" style={{ flex: 1 }}>
          <Loader2 className="animate-spin gradient-text" size={40} />
        </div>
      </div>
    );
  }

  return (
    <div style={{ background: 'var(--bg-primary)', height: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Navbar />
      
      <main className="resume-builder">
        {/* Left Panel: AI Editor */}
        <aside className="builder-sidebar">
          <div className="builder-header">
            <h1 className="builder-title">AI Resume Builder</h1>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
              We've synced your EduVerse progress.
            </p>
          </div>

          <div className="form-section">
            <div className="form-section-title">Personal Information</div>
            <div className="input-group">
              <label>Full Name</label>
              <input type="text" className="builder-input" value={resumeData?.personalInfo?.name || ''} onChange={(e) => handleInputChange(e, 'name')} />
            </div>
            <div className="input-group">
              <label>Professional Title</label>
              <input type="text" className="builder-input" value={resumeData?.personalInfo?.title || ''} onChange={(e) => handleInputChange(e, 'title')} />
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
              <div className="input-group">
                <label>Email</label>
                <input type="email" className="builder-input" value={resumeData?.personalInfo?.email || ''} onChange={(e) => handleInputChange(e, 'email')} />
              </div>
              <div className="input-group">
                <label>GitHub</label>
                <input type="text" className="builder-input" value={resumeData?.personalInfo?.github || ''} onChange={(e) => handleInputChange(e, 'github')} />
              </div>
            </div>
          </div>

          <div className="form-section">
            <div className="form-section-title flex-between">
              Skills
              <button 
                style={{ color: 'var(--color-indigo)', fontSize: '0.8rem', display: 'flex', alignItems: 'center', gap: '4px', background: 'none', border: 'none', cursor: 'pointer' }}
                onClick={handleSyncCodingHub}
              >
                <RefreshCw size={12}/> Sync from Coding Hub
              </button>
            </div>
            <textarea 
              className="builder-input" 
              rows="3" 
              value={resumeData?.skills.join(', ')}
              onChange={(e) => setResumeData({...resumeData, skills: e.target.value.split(', ')})}
            />
          </div>

          <div className="ai-suggestion-box">
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--color-indigo)', fontWeight: 600, marginBottom: '8px' }}>
              <Wand2 size={18} /> ATS Optimization
            </div>
            {aiFeedback ? (
              <div>
                <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginBottom: '8px' }}>{aiFeedback.aiFeedback}</p>
                <div style={{ display: 'flex', alignItems: 'center', gap: '4px', color: 'var(--color-emerald)', fontSize: '0.85rem', fontWeight: 600 }}>
                  <CheckCircle2 size={14} /> ATS Score: {aiFeedback.atsScore}/100
                </div>
              </div>
            ) : (
              <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginBottom: '12px' }}>
                Ready to review your resume against common Applicant Tracking Systems?
              </p>
            )}
            <button 
              className="btn-primary flex-center" 
              style={{ width: '100%', gap: '8px', padding: '8px' }}
              onClick={handleGenerate}
              disabled={isGenerating}
            >
              {isGenerating ? <Loader2 size={16} className="animate-spin" /> : <Sparkles size={16} />}
              {isGenerating ? 'Analyzing...' : 'Generate AI Feedback'}
            </button>
          </div>
        </aside>

        {/* Right Panel: Live Document Preview */}
        <div className="resume-preview-pane">
          <div className="preview-toolbar">
            <div style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>Live Preview (A4 format)</div>
            <button 
              className="btn-secondary flex-center" 
              style={{ gap: '8px', padding: '6px 12px' }}
              onClick={handleExportPDF}
            >
              <Download size={16} /> Export PDF
            </button>
          </div>
          
          <div className="document-container">
            {/* Rendered Document */}
            <div className="resume-document">
              <div className="doc-header">
                <div className="doc-name">{resumeData?.personalInfo?.name}</div>
                <div style={{ fontSize: '1.1rem', color: '#374151', marginBottom: '12px' }}>{resumeData?.personalInfo?.title}</div>
                <div className="doc-contact">
                  <span>{resumeData?.personalInfo?.email}</span>
                  <span>|</span>
                  <span>{resumeData?.personalInfo?.github}</span>
                  <span>|</span>
                  <span>{resumeData?.personalInfo?.linkedin}</span>
                </div>
              </div>

              <div className="doc-section">
                <div className="doc-section-title">Technical Skills</div>
                <div className="doc-skills">
                  {resumeData?.skills.map((skill, index) => (
                    <span key={index} className="doc-skill-tag">{skill.trim()}</span>
                  ))}
                </div>
              </div>

              <div className="doc-section">
                <div className="doc-section-title">Projects & Experience</div>
                {resumeData?.projects.map((proj, index) => (
                  <div key={index} className="doc-item">
                    <div className="doc-item-header">
                      <div className="doc-item-title">{proj.title}</div>
                      <div className="doc-item-date">2026 - Present</div>
                    </div>
                    <div className="doc-item-subtitle" style={{ marginBottom: '8px' }}>
                      Tech Stack: {proj.technologies.join(', ')}
                    </div>
                    <div className="doc-item-desc">
                      • {proj.description}
                    </div>
                  </div>
                ))}
              </div>

              <div className="doc-section">
                <div className="doc-section-title">Education</div>
                {resumeData?.education.map((edu, index) => (
                  <div key={index} className="doc-item">
                    <div className="doc-item-header">
                      <div className="doc-item-title">{edu.institution}</div>
                      <div className="doc-item-date">{edu.year}</div>
                    </div>
                    <div className="doc-item-desc">
                      {edu.degree}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </main>

      <FloatingAIAssistant />
    </div>
  );
};

export default ResumeBuilder;
