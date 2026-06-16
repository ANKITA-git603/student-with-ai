import React from 'react';
import { Sparkles, ArrowRight } from 'lucide-react';
import './HeroSpotlight.css';

const HeroSpotlight = () => {
  return (
    <div className="hero-spotlight">
      <div className="hero-content">
        <div className="hero-badge">
          <Sparkles size={16} />
          AI Top Pick for You
        </div>
        <h1 className="hero-title">
          Mastering <span className="gradient-text">System Design</span> in the AI Era
        </h1>
        <p className="hero-desc">
          Based on your recent progress in backend engineering, EduVerse AI recommends this highly acclaimed guide by Alex Xu to elevate your architecture skills.
        </p>
        <div className="hero-actions">
          <button className="btn-primary flex-center" style={{ gap: '8px' }}>
            Get Now - $39.99
            <ArrowRight size={18} />
          </button>
          <button className="btn-secondary">Read Sample</button>
        </div>
      </div>
      <div className="hero-visual">
        <img 
          src="https://images.unsplash.com/photo-1532012197267-da84d127e765?auto=format&fit=crop&q=80&w=400&h=550" 
          alt="System Design Book" 
          className="floating-book"
        />
      </div>
    </div>
  );
};

export default HeroSpotlight;
