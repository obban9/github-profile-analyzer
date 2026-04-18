import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const MAX_RECENT = 6;

export default function HomePage() {
  const [username, setUsername] = useState('');
  const [recent, setRecent] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    try {
      const stored = JSON.parse(localStorage.getItem('gh_recent') || '[]');
      setRecent(stored);
    } catch {}
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmed = username.trim();
    if (!trimmed) return;
    saveRecent(trimmed);
    navigate(`/analyze/${trimmed}`);
  };

  const saveRecent = (name) => {
    const updated = [name, ...recent.filter((r) => r !== name)].slice(0, MAX_RECENT);
    localStorage.setItem('gh_recent', JSON.stringify(updated));
  };

  const handleRecentClick = (name) => {
    saveRecent(name);
    navigate(`/analyze/${name}`);
  };

  return (
    <div className="page-container">
      {/* Background Orbs */}
      <div className="bg-orbs">
        <div className="orb orb-1" />
        <div className="orb orb-2" />
        <div className="orb orb-3" />
      </div>

      {/* Navbar */}
      <nav className="navbar">
        <div className="navbar-brand">
          <svg viewBox="0 0 16 16" aria-hidden="true">
            <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z" />
          </svg>
          ProfileAnalyzer
        </div>
        <a
          href="https://github.com"
          target="_blank"
          rel="noopener noreferrer"
          className="btn-secondary"
          style={{ fontSize: '0.8rem' }}
        >
          GitHub
        </a>
      </nav>

      {/* Hero */}
      <div className="hero">
        <div className="hero-badge">
          <svg width="12" height="12" viewBox="0 0 16 16" fill="currentColor">
            <path d="M8 .25a.75.75 0 01.673.418l1.882 3.815 4.21.612a.75.75 0 01.416 1.279l-3.046 2.97.719 4.192a.75.75 0 01-1.088.791L8 12.347l-3.766 1.98a.75.75 0 01-1.088-.79l.72-4.194L.818 6.374a.75.75 0 01.416-1.28l4.21-.611L7.327.668A.75.75 0 018 .25z" />
          </svg>
          GitHub Profile Score · Insights · Visualization
        </div>

        <h1>
          Analyze Any&nbsp;
          <span className="gradient-text">GitHub Profile</span>
        </h1>

        <p>
          Instantly get visual insights, language breakdowns, repository stats,
          and a calculated developer score for any GitHub user.
        </p>

        <form className="search-form" onSubmit={handleSubmit}>
          <div className="search-input-wrapper">
            <svg viewBox="0 0 16 16" fill="currentColor">
              <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z" />
            </svg>
            <input
              id="username-input"
              className="search-input"
              type="text"
              placeholder="Enter GitHub username (e.g. torvalds)"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              autoComplete="off"
              spellCheck={false}
            />
          </div>
          <button id="analyze-btn" type="submit" className="btn-primary" disabled={!username.trim()}>
            Analyze
          </button>
        </form>

        {recent.length > 0 && (
          <div className="recent-searches">
            <span className="recent-label">Recent:</span>
            {recent.map((r) => (
              <button key={r} className="recent-chip" onClick={() => handleRecentClick(r)}>
                {r}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Feature Cards */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
          gap: '16px',
          marginTop: '20px',
          paddingBottom: '60px',
        }}
      >
        {[
          { icon: '📊', title: 'Visual Insights', desc: 'Charts for language usage, stars, and repo activity' },
          { icon: '🏆', title: 'Profile Score', desc: 'Computed score based on repos, stars & followers' },
          { icon: '⚡', title: 'Smart Caching', desc: 'MongoDB-backed cache for blazing fast re-visits' },
          { icon: '🔍', title: 'Deep Analysis', desc: 'Language breakdown across all public repositories' },
        ].map((f) => (
          <div key={f.title} className="glass-card" style={{ padding: '20px', textAlign: 'center' }}>
            <div style={{ fontSize: '2rem', marginBottom: '10px' }}>{f.icon}</div>
            <div style={{ fontWeight: 600, marginBottom: '6px', fontSize: '0.95rem' }}>{f.title}</div>
            <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>{f.desc}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
