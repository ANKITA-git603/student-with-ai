import React, { useState } from 'react';
import { BookOpen, Code, Compass, Star, TrendingUp, Sparkles, Filter } from 'lucide-react';
import './Sidebar.css';

const Sidebar = () => {
  const [aiSort, setAiSort] = useState(true);

  return (
    <aside className="sidebar">
      
      {/* Categories */}
      <div className="sidebar-section">
        <h3 className="sidebar-title">Categories</h3>
        <ul className="filter-list">
          <li className="filter-item active">
            <Compass size={18} className="filter-icon" />
            <span>Discover</span>
          </li>
          <li className="filter-item">
            <Code size={18} className="filter-icon" />
            <span>Programming</span>
          </li>
          <li className="filter-item">
            <BookOpen size={18} className="filter-icon" />
            <span>Computer Science</span>
          </li>
          <li className="filter-item">
            <Star size={18} className="filter-icon" />
            <span>Design & UX</span>
          </li>
        </ul>
      </div>

      {/* Sorting */}
      <div className="sidebar-section">
        <h3 className="sidebar-title flex-between">
          <span>Sort By</span>
          <Filter size={14} />
        </h3>
        <ul className="filter-list">
          <li className="filter-item">
            <TrendingUp size={18} className="filter-icon" />
            <span>Trending</span>
          </li>
          <li className="filter-item">
            <span>Highest Rated</span>
          </li>
          <li className="filter-item">
            <span>Newest Releases</span>
          </li>
        </ul>
      </div>

      {/* AI Feature Toggle */}
      <div className="ai-smart-sort">
        <div className="ai-sort-header">
          <Sparkles size={16} />
          <span>AI Smart Recommendations</span>
        </div>
        <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: 'var(--spacing-3)' }}>
          Let EduVerse AI personalize your feed based on your learning goals.
        </p>
        <div 
          className={`toggle-switch ${aiSort ? 'active' : ''}`}
          onClick={() => setAiSort(!aiSort)}
        >
          <div className="toggle-knob"></div>
        </div>
      </div>

    </aside>
  );
};

export default Sidebar;
