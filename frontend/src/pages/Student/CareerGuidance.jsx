import React, { useState, useEffect } from 'react';
import Navbar from '../../components/layout/Navbar';
import FloatingAIAssistant from '../../components/ai/FloatingAIAssistant';
import {
  Target,
  TrendingUp,
  Clock,
  DollarSign,
  Check,
  Play,
  Lock,
  Sparkles,
  ArrowRight,
  Loader2
} from 'lucide-react';
import { Link } from 'react-router-dom';
import './CareerGuidance.css';

const CareerGuidance = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchRoadmap = async (career = 'Full-Stack Developer', level = 'Beginner') => {
    setLoading(true);
    try {
      const res = await fetch(`/api/career/roadmap?targetCareer=${encodeURIComponent(career)}&currentLevel=${encodeURIComponent(level)}`);
      const resData = await res.json();
      setData(resData);
    } catch (err) {
      console.error("Failed to load career roadmap", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRoadmap();
  }, []);

  const handleChangeCareer = () => {
    const career = prompt("Enter your dream target career:", data?.targetCareer || "Cloud Architect");
    if (!career || !career.trim()) return;
    const level = prompt("Enter your current level (Beginner, Intermediate, Advanced):", "Beginner");
    if (!level || !level.trim()) return;

    fetchRoadmap(career.trim(), level.trim());
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'completed':
        return <Check size={14} />;
      case 'in-progress':
        return <Play size={14} />;
      case 'locked':
        return <Lock size={14} />;
      default:
        return null;
    }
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
    <div style={{ background: 'var(--bg-primary)' }}>
      <Navbar />

      <main className="container career-guidance">
        <div className="career-header">
          <div>
            <h1 className="gradient-text" style={{ fontSize: '2.5rem', fontWeight: 800, marginBottom: '8px' }}>
              AI Career Guidance
            </h1>
            <p style={{ color: 'var(--text-secondary)' }}>
              Your personalized roadmap to becoming a {data?.targetCareer || 'your target career'}.
            </p>
          </div>

          <button className="btn-secondary" style={{ display: 'flex', gap: '8px', alignItems: 'center' }} onClick={handleChangeCareer}>
            <Target size={18} /> Change Target Career
          </button>
        </div>

        <div className="career-grid">
          <div className="career-sidebar">
            <div className="career-card">
              <div className="card-title">
                <TrendingUp size={18} /> Overall Progress
              </div>
              <div className="career-metric">{data?.overallProgress ?? 0}%</div>
              <div className="career-submetric">Level: {data?.currentLevel ?? 1}</div>
              <div className="progress-bar-bg">
                <div
                  className="progress-bar-fill"
                  style={{ width: `${data?.overallProgress ?? 0}%` }}
                />
              </div>
            </div>

            <div className="career-card">
              <div className="card-title">
                <Clock size={18} /> Est. Time to Job
              </div>
              <div className="career-metric">{data?.estimatedTimeToJob || '—'}</div>
              <div className="career-submetric">Based on your learning velocity</div>
            </div>

            <div className="career-card">
              <div className="card-title">
                <DollarSign size={18} /> Salary Prediction
              </div>
              <div className="career-metric" style={{ fontSize: '1.25rem' }}>
                {data?.salaryPrediction || '—'}
              </div>
              <div className="career-submetric">Market avg for {data?.targetCareer || 'this role'}</div>
            </div>
          </div>

          <div>
            <div className="skill-tree-container">
              <h2
  style={{
    fontSize: '1.5rem',
    fontWeight: 700,
    marginBottom: 'var(--spacing-6)',
    position: 'relative',
    zIndex: 1
  }}
>
  Skill Tree Pathway
</h2>
              <div className="tree-nodes">
                {(data?.skillTree || []).map((node) => (
                  <div key={node.id} className={`tree-node ${node.status}`}>
                    <div className="tree-node-icon">
                      {getStatusIcon(node.status)}
                    </div>

                    <div className="node-header">
                      <div className="node-title">{node.title}</div>
                      <div className={`node-badge ${node.status}`}>
                        {node.status?.replace('-', ' ')}
                      </div>
                    </div>

                    {node.status === 'in-progress' && (
                      <div className="progress-bar-bg" style={{ marginBottom: '16px', height: '4px' }}>
                        <div
                          className="progress-bar-fill"
                          style={{ width: `${node.progress ?? 0}%` }}
                        />
                      </div>
                    )}

                    <div className="node-skills">
                      {(node.skills || []).map((skill, i) => (
                        <span key={i} className="skill-tag">
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="ai-recommendation">
              <div
                style={{
                  flexShrink: 0,
                  padding: '8px',
                  background: 'var(--color-indigo)',
                  borderRadius: '50%',
                  color: 'white',
                }}
              >
                <Sparkles size={24} />
              </div>

              <div className="recommendation-content">
                <h3>EduVerse AI Recommendation</h3>
                <p>{data?.recommendedAction?.reason || 'No recommendation available right now.'}</p>

                {data?.recommendedAction?.link ? (
                  <Link
                    to={data.recommendedAction.link}
                    className="btn-primary"
                    style={{ display: 'inline-flex', gap: '8px', alignItems: 'center' }}
                  >
                    Start Course: {data?.recommendedAction?.title || 'Recommended Course'} <ArrowRight size={16} />
                  </Link>
                ) : (
                  <div className="btn-primary" style={{ display: 'inline-flex', gap: '8px', alignItems: 'center' }}>
                    Start Course <ArrowRight size={16} />
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </main>

      <FloatingAIAssistant />
    </div>
  );
};

export default CareerGuidance;