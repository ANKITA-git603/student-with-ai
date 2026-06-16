import React, { useState, useEffect } from 'react';
import Navbar from '../../components/layout/Navbar';
import FloatingAIAssistant from '../../components/ai/FloatingAIAssistant';
import { Users, Trophy, Flame, Plus, MessageSquare, Loader2, X, Send, Award } from 'lucide-react';
import './CommunityHub.css';

const CommunityHub = () => {
  const [leaderboard, setLeaderboard] = useState([]);
  const [groups, setGroups] = useState([]);
  const [loading, setLoading] = useState(true);

  // Group chat drawer states
  const [activeChatGroup, setActiveChatGroup] = useState(null);
  const [chatMessages, setChatMessages] = useState([]);
  const [chatInput, setChatInput] = useState('');

  // Group creation states
  const [isCreatingGroup, setIsCreatingGroup] = useState(false);
  const [newGroupName, setNewGroupName] = useState('');
  const [newGroupTopic, setNewGroupTopic] = useState('Frontend');
  const [newGroupDescription, setNewGroupDescription] = useState('');
  const [newGroupPrivacy, setNewGroupPrivacy] = useState('public');
  const [newGroupMembers, setNewGroupMembers] = useState(1);

  // Sync state
  const [isSyncing, setIsSyncing] = useState(false);

  useEffect(() => {
    fetchCommunityData();
  }, []);

  const fetchCommunityData = async () => {
    try {
      const [leaderboardRes, groupsRes] = await Promise.all([
        fetch('/api/community/leaderboard'),
        fetch('/api/community/groups')
      ]);
      
      setLeaderboard(await leaderboardRes.json());
      setGroups(await groupsRes.json());
    } catch (err) {
      console.error("Failed to load community data", err);
    } finally {
      setLoading(false);
    }
  };

  const handleJoinGroup = async (groupId) => {
    try {
      const response = await fetch('/api/community/groups/join', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id: groupId })
      });
      const data = await response.json();
      if (data.success) {
        setGroups(data.groups);
        
        // Gamification Reward: Dynamically update user's XP locally to wow the user!
        setLeaderboard(prev => prev.map(player => {
          if (player.isCurrentUser) {
            return { ...player, xp: player.xp + 150 }; // Add 150 XP for joining groups
          }
          return player;
        }));
      }
    } catch (err) {
      console.error("Failed to join group", err);
    }
  };

  const handleCreateGroup = async (e) => {
    e.preventDefault();
    if (!newGroupName.trim()) return;

    try {
      const response = await fetch('/api/community/groups', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          name: newGroupName, 
          topic: newGroupTopic,
          description: newGroupDescription,
          privacy: newGroupPrivacy,
          members: Number(newGroupMembers)
        })
      });
      const data = await response.json();
      if (data.success) {
        setGroups(data.groups);
        setIsCreatingGroup(false);
        setNewGroupName('');
        setNewGroupDescription('');
        setNewGroupPrivacy('public');
        setNewGroupMembers(1);
        
        // Gamification Reward: 300 XP for group creation!
        setLeaderboard(prev => prev.map(player => {
          if (player.isCurrentUser) {
            return { ...player, xp: player.xp + 300 };
          }
          return player;
        }));
      }
    } catch (err) {
      console.error("Failed to create group", err);
    }
  };

  const handleOpenChat = (group) => {
    setActiveChatGroup(group);
    setChatMessages([
      { id: 1, sender: 'Elena R.', content: `Welcome to the ${group.name} cohort room! Who is ready to solve today's challenge?` },
      { id: 2, sender: 'David K.', content: "I just completed the DP module, happy to jump on a whiteboard session." }
    ]);
  };

  const handleSendChatMessage = (e) => {
    e.preventDefault();
    if (!chatInput.trim()) return;

    const userMsg = {
      id: Date.now(),
      sender: 'Alex Xu (You)',
      content: chatInput,
      isSelf: true
    };

    setChatMessages(prev => [...prev, userMsg]);
    setChatInput('');

    // Simulate smart team response
    setTimeout(() => {
      setChatMessages(prev => [...prev, {
        id: Date.now() + 1,
        sender: 'Elena R.',
        content: "Awesome insight, Alex! Let's schedule that session in the Pomodoro room later."
      }]);
    }, 1500);
  };

  return (
    <div style={{ background: 'var(--bg-primary)', minHeight: '100vh' }}>
      <Navbar />
      
      <main className="container community-hub">
        <div className="community-header">
          <div>
            <h1 className="gradient-text" style={{ fontSize: '2.5rem', fontWeight: 800, marginBottom: '8px' }}>Community Hub</h1>
            <p style={{ color: 'var(--text-secondary)' }}>Connect, compete, and learn together.</p>
          </div>
          <button className="btn-primary" style={{ display: 'flex', gap: '8px', alignItems: 'center' }} onClick={() => setIsCreatingGroup(true)}>
            <Plus size={18} /> Create Group
          </button>
        </div>

        {loading ? (
          <div className="flex-center" style={{ height: '400px' }}>
            <Loader2 className="animate-spin gradient-text" size={40} />
          </div>
        ) : (
          <div className="community-grid">
            
            {/* Left Column: Study Groups */}
            <div className="panel-section">
              <h2 className="section-title"><Users size={20} className="gradient-text" /> Active Study Groups</h2>
              
              <div className="groups-grid">
                {groups.map((group, idx) => (
                  <div key={group._id || group.id || idx} className="group-card">
                    <div className="group-header">
                      <div className="group-title">{group.name}</div>
                      <div className="group-topic">{group.topic}</div>
                    </div>
                    
                    <div className="group-stats">
                      <div className="stat-item"><Users size={14} /> {group.members}</div>
                      <div className="stat-item" style={{ color: 'var(--color-emerald)' }}><div style={{ width: 6, height: 6, borderRadius: '50%', background: 'var(--color-emerald)', display: 'inline-block' }}></div> {group.active} online</div>
                    </div>
                    
                    <button 
                      className={group.isJoined ? "btn-secondary" : "btn-primary"} 
                      style={{ width: '100%', padding: '6px' }}
                      onClick={() => group.isJoined ? handleOpenChat(group) : handleJoinGroup(group._id || group.id)}
                    >
                      {group.isJoined ? 'Open Chat' : 'Join Group'}
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Column: Gamification Leaderboard */}
            <div className="panel-section">
              <h2 className="section-title flex-between" style={{ width: '100%' }}>
                <span style={{ display: 'flex', gap: '8px', alignItems: 'center' }}><Trophy size={20} style={{ color: '#FCD34D' }} /> Global Top 5</span>
                <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Season 4</span>
              </h2>
              
              <div className="leaderboard-list">
                {leaderboard.map((player, idx) => (
                  <div key={player.rank || player.name || idx} className={`leaderboard-item ${player.isCurrentUser ? 'is-current' : ''}`}>
                    <div className={`rank-badge rank-${player.rank}`}>{player.rank}</div>
                    <div className="player-info">
                      <div className="player-name">
                        {player.name}
                        {player.badge && <span className="player-badge">{player.badge}</span>}
                      </div>
                    </div>
                    <div className="player-stats">
                      <div className="player-xp">{player.xp.toLocaleString()} XP</div>
                      <div className="player-streak"><Flame size={12} /> {player.streak}</div>
                    </div>
                  </div>
                ))}
              </div>
              
              <div style={{ marginTop: 'var(--spacing-6)', paddingTop: 'var(--spacing-4)', borderTop: '1px solid var(--border-light)', textAlign: 'center' }}>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: 'var(--spacing-4)' }}>
                  You earned <strong style={{ color: 'var(--color-emerald)' }}>+XP boost rewards</strong>! pass Elena R to secure Grandmaster badge!
                </p>
                <button className="btn-secondary" style={{ width: '100%' }}>View Full Rankings</button>
              </div>
            </div>

          </div>
        )}
      </main>

      {/* CREATE GROUP MODAL */}
      {isCreatingGroup && (
        <div style={{
          position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
          background: 'rgba(0, 0, 0, 0.7)', backdropFilter: 'blur(8px)',
          display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000
        }}>
          <div className="panel" style={{ width: '420px', padding: '24px', background: 'var(--bg-secondary)', borderRadius: '16px', border: '1px solid var(--border-medium)', animation: 'scaleUp 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '20px' }}>
              <h2 style={{ fontSize: '1.25rem', fontWeight: 700 }} className="gradient-text">Create Study Cohort</h2>
              <button onClick={() => setIsCreatingGroup(false)} style={{ background: 'none', border: 'none', color: '#fff', cursor: 'pointer' }}><X size={20} /></button>
            </div>
            
            <form onSubmit={handleCreateGroup} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              <div>
                <label style={{ display: 'block', fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '6px' }}>Cohort Name</label>
                <input 
                  type="text" 
                  className="auth-input" 
                  placeholder="e.g. Advanced System Design"
                  value={newGroupName} 
                  onChange={e => setNewGroupName(e.target.value)}
                  style={{ width: '100%', background: 'rgba(0,0,0,0.2)', color: '#fff', border: '1px solid var(--border-light)', borderRadius: '8px', padding: '10px', boxSizing: 'border-box' }}
                  required
                />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '6px' }}>Description</label>
                <textarea 
                  className="auth-input" 
                  placeholder="Explain what members will study..."
                  value={newGroupDescription} 
                  onChange={e => setNewGroupDescription(e.target.value)}
                  style={{ width: '100%', background: 'rgba(0,0,0,0.2)', color: '#fff', border: '1px solid var(--border-light)', borderRadius: '8px', padding: '10px', boxSizing: 'border-box', height: '60px', fontFamily: 'inherit', resize: 'none' }}
                  required
                />
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '6px' }}>Category / Topic</label>
                  <select 
                    className="auth-input" 
                    value={newGroupTopic} 
                    onChange={e => setNewGroupTopic(e.target.value)}
                    style={{ width: '100%', background: 'rgba(0,0,0,0.2)', color: '#fff', border: '1px solid var(--border-light)', borderRadius: '8px', padding: '10px', boxSizing: 'border-box', cursor: 'pointer' }}
                  >
                    <option value="Frontend">Frontend Development</option>
                    <option value="Algorithms">Algorithms & DSA</option>
                    <option value="Architecture">System Design</option>
                    <option value="Data Science">Data Science / ML</option>
                  </select>
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '6px' }}>Privacy Settings</label>
                  <select 
                    className="auth-input" 
                    value={newGroupPrivacy} 
                    onChange={e => setNewGroupPrivacy(e.target.value)}
                    style={{ width: '100%', background: 'rgba(0,0,0,0.2)', color: '#fff', border: '1px solid var(--border-light)', borderRadius: '8px', padding: '10px', boxSizing: 'border-box', cursor: 'pointer' }}
                  >
                    <option value="public">Public</option>
                    <option value="private">Private</option>
                  </select>
                </div>
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '6px' }}>Initial Member Count</label>
                <input 
                  type="number" 
                  className="auth-input" 
                  min="1"
                  value={newGroupMembers} 
                  onChange={e => setNewGroupMembers(e.target.value)}
                  style={{ width: '100%', background: 'rgba(0,0,0,0.2)', color: '#fff', border: '1px solid var(--border-light)', borderRadius: '8px', padding: '10px', boxSizing: 'border-box' }}
                  required
                />
              </div>
              
              <button type="submit" className="btn-primary" style={{ width: '100%', padding: '12px', marginTop: '6px' }}>
                Create Cohort (+300 XP Boost)
              </button>
            </form>
          </div>
        </div>
      )}

      {/* COHORT GROUP CHAT DRAWER */}
      {activeChatGroup && (
        <div style={{
          position: 'fixed', bottom: '24px', right: '90px', width: '380px', height: '480px',
          background: 'var(--glass-bg)', backdropFilter: 'var(--glass-blur)', WebkitBackdropFilter: 'var(--glass-blur)',
          borderRadius: '16px', border: '1px solid var(--border-medium)', boxShadow: '0 20px 40px rgba(0,0,0,0.5)',
          display: 'flex', flexDirection: 'column', zIndex: 90, overflow: 'hidden', animation: 'slideUp 0.3s ease-out'
        }}>
          <div style={{ padding: '16px', background: 'rgba(255,255,255,0.03)', borderBottom: '1px solid var(--border-light)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <div style={{ fontWeight: 600, fontSize: '1rem', color: '#fff' }}>💬 {activeChatGroup.name} Chat</div>
              <div style={{ fontSize: '0.75rem', color: 'var(--color-emerald)', display: 'flex', alignItems: 'center', gap: '4px' }}>
                <span style={{ width: 6, height: 6, borderRadius: '50%', background: 'var(--color-emerald)', display: 'inline-block' }}></span> Active Group Session
              </div>
            </div>
            <button onClick={() => setActiveChatGroup(null)} style={{ background: 'none', border: 'none', color: '#fff', cursor: 'pointer' }}><X size={18} /></button>
          </div>
          
          <div style={{ flex: 1, padding: '16px', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {chatMessages.map((msg, idx) => (
              <div key={msg.id || idx} style={{
                padding: '10px 14px', borderRadius: '12px', maxWidth: '80%',
                background: msg.isSelf ? 'rgba(79, 70, 229, 0.2)' : 'rgba(255,255,255,0.05)',
                border: msg.isSelf ? '1px solid rgba(79, 70, 229, 0.3)' : '1px solid var(--border-light)',
                alignSelf: msg.isSelf ? 'flex-end' : 'flex-start'
              }}>
                <div style={{ fontSize: '0.75rem', fontWeight: 600, color: msg.isSelf ? 'var(--color-indigo)' : 'var(--color-cyan)', marginBottom: '4px' }}>{msg.sender}</div>
                <div style={{ fontSize: '0.85rem', color: '#fff', lineHeight: 1.4 }}>{msg.content}</div>
              </div>
            ))}
          </div>
          
          <form onSubmit={handleSendChatMessage} style={{ padding: '12px', borderTop: '1px solid var(--border-light)', background: 'rgba(0,0,0,0.2)' }}>
            <div style={{ display: 'flex', gap: '8px' }}>
              <input 
                type="text" 
                placeholder="Type cohort message..." 
                value={chatInput} 
                onChange={e => setChatInput(e.target.value)}
                style={{ flex: 1, background: 'rgba(255,255,255,0.05)', border: '1px solid var(--border-light)', borderRadius: '8px', color: '#fff', padding: '8px 12px', fontSize: '0.85rem' }}
              />
              <button type="submit" style={{ width: '36px', height: '36px', borderRadius: '8px', background: 'var(--color-indigo)', border: 'none', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}>
                <Send size={16} />
              </button>
            </div>
          </form>
        </div>
      )}

      <FloatingAIAssistant />
    </div>
  );
};

export default CommunityHub;
