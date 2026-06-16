import React, { useState, useRef, useEffect } from 'react';
import { 
  Search, Bell, ShoppingCart, Heart, Sparkles, BookOpen, 
  LayoutDashboard, Code, Users, Briefcase, Map, 
  HelpCircle, LogOut, ChevronDown, User, Store, School,
  Menu, X, Book, Award, Star, ArrowRight, Loader2
} from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import './Navbar.css';

const Navbar = () => {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navigate = useNavigate();
  const dropdownRef = useRef(null);

  // Search State
  const [searchVal, setSearchVal] = useState('');
  const [searchResults, setSearchResults] = useState({ books: [], classes: [], teachers: [], schools: [], groups: [] });
  const [showSearchDropdown, setShowSearchDropdown] = useState(false);
  const [searching, setSearching] = useState(false);
  const [searchFilter, setSearchFilter] = useState('All'); // 'All', 'books', 'teachers', 'classes', 'groups'
  const [sortByRating, setSortByRating] = useState(false);

  // Get active session
  const userStr = localStorage.getItem('eduverse_user');
  const user = userStr ? JSON.parse(userStr) : null;
  const isLoggedIn = !!user;

  // Handle outside click to close dropdowns
  useEffect(() => {
    const handleOutsideClick = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, []);

  // Fetch search results on value change (with simple debounce check)
  useEffect(() => {
    if (!searchVal.trim()) {
      setSearchResults({ books: [], classes: [], teachers: [], schools: [], groups: [] });
      return;
    }

    setSearching(true);
    const delayDebounce = setTimeout(() => {
      fetch(`/api/search?q=${searchVal}`)
        .then(res => res.json())
        .then(data => {
          if (data.success) {
            setSearchResults(data);
          }
          setSearching(false);
        })
        .catch(err => {
          console.error(err);
          setSearching(false);
        });
    }, 350);

    return () => clearTimeout(delayDebounce);
  }, [searchVal]);

  const handleSignOut = () => {
    localStorage.removeItem('eduverse_token');
    localStorage.removeItem('eduverse_user');
    setDropdownOpen(false);
    navigate('/');
    window.location.reload();
  };

  const handleSuggestionClick = (type, item) => {
    setShowSearchDropdown(false);
    setSearchVal('');
    
    if (type === 'book') {
      navigate('/marketplace');
    } else if (type === 'class') {
      navigate('/school');
    } else if (type === 'teacher') {
      navigate('/teacher');
    } else if (type === 'group') {
      navigate('/community');
    } else if (type === 'school') {
      navigate('/school');
    }
  };

  // Render role-based link paths
  const renderLinks = () => {
    if (!isLoggedIn) {
      return (
        <>
          <Link to="/marketplace" className="nav-link"><BookOpen size={16}/> Library</Link>
          <Link to="/login" className="nav-link"><HelpCircle size={16}/> Solutions</Link>
        </>
      );
    }

    switch (user.role) {
      case 'student':
        return (
          <>
            <Link to="/student" className="nav-link"><LayoutDashboard size={16}/> Dashboard</Link>
            <Link to="/marketplace" className="nav-link"><BookOpen size={16}/> Library</Link>
            <Link to="/coding" className="nav-link"><Code size={16}/> IDE</Link>
            <Link to="/community" className="nav-link"><Users size={16}/> Community</Link>
            <Link to="/career" className="nav-link"><Map size={16}/> Career AI</Link>
            <Link to="/doubt-solver" className="nav-link"><HelpCircle size={16}/> AI Tutor</Link>
          </>
        );
      case 'teacher':
      case 'faculty':
        return (
          <>
            <Link to="/teacher" className="nav-link"><LayoutDashboard size={16}/> Creator Studio</Link>
            <Link to="/marketplace" className="nav-link"><BookOpen size={16}/> Library</Link>
            <Link to="/community" className="nav-link"><Users size={16}/> Community</Link>
            <Link to="/doubt-solver" className="nav-link"><HelpCircle size={16}/> AI Tutor</Link>
          </>
        );
      case 'parent':
        return (
          <>
            <Link to="/parent" className="nav-link"><LayoutDashboard size={16}/> Parent Portal</Link>
            <Link to="/marketplace" className="nav-link"><BookOpen size={16}/> Library</Link>
            <Link to="/doubt-solver" className="nav-link"><HelpCircle size={16}/> AI Tutor</Link>
          </>
        );
      case 'school':
      case 'coaching':
      case 'principal':
      case 'admin':
        return (
          <>
            <Link to="/school" className="nav-link"><School size={16}/> School ERP</Link>
            <Link to="/marketplace" className="nav-link"><BookOpen size={16}/> Library</Link>
            <Link to="/community" className="nav-link"><Users size={16}/> Community</Link>
          </>
        );
      case 'hod':
        return (
          <>
            <Link to="/hod" className="nav-link"><School size={16}/> HOD Panel</Link>
            <Link to="/marketplace" className="nav-link"><BookOpen size={16}/> Library</Link>
            <Link to="/community" className="nav-link"><Users size={16}/> Community</Link>
          </>
        );
      case 'gov':
      case 'board':
        return (
          <>
            <Link to="/gov" className="nav-link"><School size={16}/> Gov Portal</Link>
            <Link to="/marketplace" className="nav-link"><BookOpen size={16}/> Library</Link>
            <Link to="/community" className="nav-link"><Users size={16}/> Community</Link>
          </>
        );
      case 'shopkeeper':
      case 'librarian':
        return (
          <>
            <Link to="/shopkeeper" className="nav-link"><Store size={16}/> Inventory Portal</Link>
            <Link to="/marketplace" className="nav-link"><BookOpen size={16}/> Book Marketplace</Link>
            <Link to="/community" className="nav-link"><Users size={16}/> Community</Link>
          </>
        );
      default:
        return (
          <>
            <Link to="/marketplace" className="nav-link"><BookOpen size={16}/> Library</Link>
            <Link to="/community" className="nav-link"><Users size={16}/> Community</Link>
          </>
        );
    }
  };

  // Autocomplete Filtered results
  const getFilteredSuggestions = () => {
    let list = [];
    
    if (searchFilter === 'All' || searchFilter === 'books') {
      searchResults.books.forEach(b => list.push({ ...b, typeLabel: 'Book', label: b.title, desc: `By ${b.author} | ₹${b.price}`, score: b.rating || 5 }));
    }
    if (searchFilter === 'All' || searchFilter === 'teachers') {
      searchResults.teachers.forEach(t => list.push({ ...t, typeLabel: 'Educator', label: t.name, desc: `Expertise: ${t.subjectExpertise || 'CS'}`, score: 4.8 }));
    }
    if (searchFilter === 'All' || searchFilter === 'classes') {
      searchResults.classes.forEach(c => list.push({ ...c, typeLabel: 'Class', label: c.name, desc: `Syllabus: ${c.syllabus}`, score: 4.5 }));
    }
    if (searchFilter === 'All' || searchFilter === 'groups') {
      searchResults.groups.forEach(g => list.push({ ...g, typeLabel: 'Study Cohort', label: g.name, desc: `Topic: ${g.topic} | ${g.members} members`, score: 4.6 }));
    }

    if (sortByRating) {
      list.sort((a, b) => b.score - a.score);
    }
    return list;
  };

  const filteredSuggestions = getFilteredSuggestions();

  return (
    <nav className="navbar glass-panel">
      <div className="container navbar-container">
        
        {/* Logo */}
        <Link to="/" className="navbar-logo" style={{ textDecoration: 'none' }}>
          <div className="navbar-logo-icon">
            <Sparkles size={18} />
          </div>
          <span>Edu<span className="gradient-text">Verse</span></span>
        </Link>

        {/* Desktop Navigation Links */}
        <div className="navbar-links-desktop">
          {renderLinks()}
        </div>

        {/* Autocomplete Search input */}
        <div className="navbar-search-wrapper">
          <div className="navbar-search">
            <Search size={16} className="navbar-search-icon" />
            <input 
              type="text" 
              placeholder="Search books, classes, teachers..." 
              className="navbar-search-input"
              value={searchVal}
              onChange={(e) => {
                setSearchVal(e.target.value);
                setShowSearchDropdown(true);
              }}
              onFocus={() => setShowSearchDropdown(true)}
            />
            {searching ? (
              <Loader2 size={14} className="animate-spin search-loader" />
            ) : (
              <div className="navbar-search-shortcut">
                <span className="shortcut-key">⌘</span>
                <span className="shortcut-key">K</span>
              </div>
            )}
          </div>

          {/* Autocomplete Dropdown */}
          {showSearchDropdown && searchVal.trim() && (
            <div className="search-suggestions-dropdown glass-card">
              <div className="dropdown-filter-header">
                <div className="filter-chips">
                  {['All', 'books', 'teachers', 'classes', 'groups'].map(chip => (
                    <button 
                      key={chip} 
                      type="button" 
                      className={`filter-chip ${searchFilter === chip ? 'active' : ''}`}
                      onClick={() => setSearchFilter(chip)}
                    >
                      {chip.charAt(0).toUpperCase() + chip.slice(1)}
                    </button>
                  ))}
                </div>
                <button 
                  type="button" 
                  className={`sort-toggle ${sortByRating ? 'active' : ''}`}
                  onClick={() => setSortByRating(!sortByRating)}
                  style={{ fontSize: '0.75rem', background: 'none', border: 'none', color: sortByRating ? 'var(--color-indigo)' : 'var(--text-secondary)', cursor: 'pointer', fontWeight: 600 }}
                >
                  ★ Sort by Rating
                </button>
              </div>

              <div className="suggestions-list-box">
                {filteredSuggestions.length === 0 ? (
                  <div className="empty-search-state">
                    No matching books, creators or cohorts found.
                  </div>
                ) : (
                  filteredSuggestions.map((item, idx) => (
                    <div 
                      key={idx} 
                      className="suggestion-result-item"
                      onClick={() => handleSuggestionClick(item.typeLabel.toLowerCase().replace('study ', ''), item)}
                    >
                      <div className="item-meta">
                        <span className={`type-badge badge-${item.typeLabel.toLowerCase().replace(' ', '')}`}>
                          {item.typeLabel}
                        </span>
                        <div className="suggestion-label">{item.label}</div>
                        <div className="suggestion-desc">{item.desc}</div>
                      </div>
                      <ArrowRight size={14} className="hover-arrow" />
                    </div>
                  ))
                )}
              </div>
            </div>
          )}
        </div>
        {/* Actions */}
        <div className="navbar-actions" style={{ position: 'relative' }}>
          {isLoggedIn ? (
            <>
              <button className="action-btn notification-btn">
                <Bell size={18} />
                <span className="notification-dot"></span>
              </button>
              
              <Link to="/wishlist" className="action-btn wishlist-btn" title="Saved Wishlist" style={{ marginRight: '6px' }}>
                <Heart size={18} />
              </Link>

              <Link to="/cart" className="action-btn cart-btn" title="Shopping Cart">
                <ShoppingCart size={18} />
              </Link>

              {/* User Avatar with Dropdown */}
              <div 
                ref={dropdownRef}
                style={{ position: 'relative', display: 'flex', alignItems: 'center', gap: '4px' }}
              >
                <div 
                  className="user-profile" 
                  onClick={() => setDropdownOpen(!dropdownOpen)}
                  style={{ display: 'flex', alignItems: 'center', gap: '6px' }}
                >
                  <img 
                    src={
                      user.role === 'shopkeeper' 
                        ? 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=100&h=100'
                        : user.role === 'school'
                        ? 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&q=80&w=100&h=100'
                        : user.role === 'teacher'
                        ? 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=100&h=100'
                        : 'https://i.pravatar.cc/150?img=68'
                    } 
                    alt="User Avatar" 
                  />
                </div>
                <ChevronDown 
                  size={14} 
                  style={{ cursor: 'pointer', color: 'var(--text-secondary)' }} 
                  onClick={() => setDropdownOpen(!dropdownOpen)}
                />

                {dropdownOpen && (
                  <div className="dropdown-menu glass-card">
                    <div style={{ padding: '8px 12px', borderBottom: '1px solid rgba(255, 255, 255, 0.08)', marginBottom: '8px' }}>
                      <div style={{ fontWeight: 700, color: 'var(--text-primary)', fontSize: '0.95rem' }}>{user.name}</div>
                      <div style={{ color: 'var(--text-muted)', fontSize: '0.8rem', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{user.email}</div>
                      <div style={{ 
                        display: 'inline-block',
                        marginTop: '6px',
                        background: 'rgba(79, 70, 229, 0.2)',
                        color: 'var(--color-indigo)',
                        fontSize: '0.7rem',
                        fontWeight: 700,
                        padding: '2px 8px',
                        borderRadius: '6px',
                        textTransform: 'uppercase'
                      }}>
                        {user.role}
                      </div>
                    </div>

                    {user.role === 'student' && (
                      <Link to="/student" className="nav-link-item" onClick={() => setDropdownOpen(false)}>
                        <LayoutDashboard size={14} /> My Dashboard
                      </Link>
                    )}
                    {user.role === 'teacher' && (
                      <Link to="/teacher" className="nav-link-item" onClick={() => setDropdownOpen(false)}>
                        <LayoutDashboard size={14} /> Creator Studio
                      </Link>
                    )}
                    {user.role === 'parent' && (
                      <Link to="/parent" className="nav-link-item" onClick={() => setDropdownOpen(false)}>
                        <LayoutDashboard size={14} /> Parent Portal
                      </Link>
                    )}
                    {(user.role === 'school' || user.role === 'coaching' || user.role === 'principal' || user.role === 'admin') && (
                      <Link to="/school" className="nav-link-item" onClick={() => setDropdownOpen(false)}>
                        <School size={14} /> Campus Admin
                      </Link>
                    )}
                    {user.role === 'hod' && (
                      <Link to="/hod" className="nav-link-item" onClick={() => setDropdownOpen(false)}>
                        <School size={14} /> HOD Panel
                      </Link>
                    )}
                    {user.role === 'gov' && (
                      <Link to="/gov" className="nav-link-item" onClick={() => setDropdownOpen(false)}>
                        <School size={14} /> Gov Portal
                      </Link>
                    )}
                    {user.role === 'shopkeeper' && (
                      <Link to="/shopkeeper" className="nav-link-item" onClick={() => setDropdownOpen(false)}>
                        <Store size={14} /> Inventory Portal
                      </Link>
                    )}

                    <button 
                      onClick={handleSignOut}
                      style={{
                        width: '100%',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '8px',
                        background: 'none',
                        border: 'none',
                        color: '#ef4444',
                        padding: '8px 12px',
                        borderRadius: '6px',
                        cursor: 'pointer',
                        fontSize: '0.9rem',
                        fontWeight: 600,
                        textAlign: 'left',
                        marginTop: '6px',
                        transition: 'background 0.2s'
                      }}
                      className="logout-hover"
                    >
                      <LogOut size={14} /> Sign Out
                    </button>
                  </div>
                )}
              </div>
            </>
          ) : (
            <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
              <Link to="/login" className="nav-link" style={{ fontWeight: 600 }}>Sign In</Link>
              <Link to="/login" className="btn-primary" style={{ padding: '8px 16px', borderRadius: '8px', textDecoration: 'none', fontSize: '0.9rem', fontWeight: 600 }}>Start Learning</Link>
            </div>
          )}
        </div>

        {/* Mobile Hamburger menu toggle button */}
        <button 
          className="mobile-hamburger-btn"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="mobile-navigation-drawer glass-card">
          <div className="mobile-links-container">
            {renderLinks()}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
