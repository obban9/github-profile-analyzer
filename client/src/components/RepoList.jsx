import { useState, useEffect, useRef } from 'react';

const LANGUAGE_COLORS = {
  JavaScript: '#f1e05a',
  TypeScript: '#3178c6',
  Python: '#3572A5',
  Java: '#b07219',
  'C++': '#f34b7d',
  C: '#555555',
  'C#': '#178600',
  Go: '#00ADD8',
  Rust: '#dea584',
  Ruby: '#701516',
  PHP: '#4F5D95',
  Swift: '#F05138',
  Kotlin: '#A97BFF',
  HTML: '#e34c26',
  CSS: '#563d7c',
  Shell: '#89e051',
  Dart: '#00B4AB',
  Scala: '#c22d40',
  R: '#198CE7',
  Vue: '#41b883',
};

export default function RepoList({ repos }) {
  const [filter, setFilter] = useState('');
  const [visible, setVisible] = useState(20);
  const inputRef = useRef();

  const filtered = repos.filter(
    (r) =>
      r.name.toLowerCase().includes(filter.toLowerCase()) ||
      (r.description || '').toLowerCase().includes(filter.toLowerCase())
  );

  const formatDate = (dateStr) => {
    const date = new Date(dateStr);
    const now = new Date();
    const diff = Math.floor((now - date) / (1000 * 60 * 60 * 24));
    if (diff === 0) return 'today';
    if (diff === 1) return 'yesterday';
    if (diff < 30) return `${diff}d ago`;
    if (diff < 365) return `${Math.floor(diff / 30)}mo ago`;
    return `${Math.floor(diff / 365)}y ago`;
  };

  return (
    <div className="repo-section fade-in">
      <div className="section-header">
        <div className="section-title">
          <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
            <path d="M2 2.5A2.5 2.5 0 014.5 0h8.75a.75.75 0 01.75.75v12.5a.75.75 0 01-.75.75h-2.5a.75.75 0 110-1.5h1.75v-2h-8a1 1 0 00-.714 1.7.75.75 0 01-1.072 1.05A2.495 2.495 0 012 11.5v-9zm10.5-1V9h-8c-.356 0-.694.074-1 .208V2.5a1 1 0 011-1h8zM5 12.25v3.25a.25.25 0 00.4.2l1.45-1.087a.25.25 0 01.3 0L8.6 15.7a.25.25 0 00.4-.2v-3.25a.25.25 0 00-.25-.25h-3.5a.25.25 0 00-.25.25z" />
          </svg>
          Repositories
          <span className="section-count">{filtered.length}</span>
        </div>
        <input
          ref={inputRef}
          className="repo-filter"
          type="text"
          placeholder="🔍 Filter repositories..."
          value={filter}
          onChange={(e) => { setFilter(e.target.value); setVisible(20); }}
        />
      </div>

      <div className="repo-grid">
        {filtered.length === 0 ? (
          <div className="no-repos">No repositories match your filter.</div>
        ) : (
          filtered.slice(0, visible).map((repo) => (
            <a
              key={repo.id}
              href={repo.html_url}
              target="_blank"
              rel="noopener noreferrer"
              className="repo-card"
              style={{ textDecoration: 'none', color: 'inherit' }}
            >
              <div className="repo-name">{repo.name}</div>
              {repo.description && (
                <div className="repo-desc">{repo.description}</div>
              )}
              {repo.topics && repo.topics.length > 0 && (
                <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                  {repo.topics.slice(0, 4).map((t) => (
                    <span
                      key={t}
                      style={{
                        background: 'rgba(88,166,255,0.1)',
                        border: '1px solid rgba(88,166,255,0.25)',
                        borderRadius: '9999px',
                        padding: '2px 8px',
                        fontSize: '0.7rem',
                        color: 'var(--accent-blue)',
                      }}
                    >
                      {t}
                    </span>
                  ))}
                </div>
              )}
              <div className="repo-footer">
                {repo.language && (
                  <span className="repo-stat">
                    <span
                      className="lang-dot"
                      style={{ background: LANGUAGE_COLORS[repo.language] || '#8b949e' }}
                    />
                    {repo.language}
                  </span>
                )}
                <span className="repo-stat">
                  <svg width="13" height="13" viewBox="0 0 16 16" fill="currentColor">
                    <path d="M8 .25a.75.75 0 01.673.418l1.882 3.815 4.21.612a.75.75 0 01.416 1.279l-3.046 2.97.719 4.192a.75.75 0 01-1.088.791L8 12.347l-3.766 1.98a.75.75 0 01-1.088-.79l.72-4.194L.818 6.374a.75.75 0 01.416-1.28l4.21-.611L7.327.668A.75.75 0 018 .25z" />
                  </svg>
                  {repo.stargazers_count}
                </span>
                <span className="repo-stat">
                  <svg width="13" height="13" viewBox="0 0 16 16" fill="currentColor">
                    <path d="M5 3.25a.75.75 0 110-1.5.75.75 0 010 1.5zm0 2.122a2.25 2.25 0 10-1.5 0v.878A2.25 2.25 0 005.75 8.5h1.5v2.128a2.251 2.251 0 101.5 0V8.5h1.5a2.25 2.25 0 002.25-2.25v-.878a2.25 2.25 0 10-1.5 0v.878a.75.75 0 01-.75.75h-4.5A.75.75 0 015 6.25v-.878zm3.75 7.378a.75.75 0 110-1.5.75.75 0 010 1.5zm3-8.75a.75.75 0 110-1.5.75.75 0 010 1.5z" />
                  </svg>
                  {repo.forks_count}
                </span>
                <span className="repo-date">Updated {formatDate(repo.updated_at)}</span>
              </div>
            </a>
          ))
        )}
      </div>

      {filtered.length > visible && (
        <div style={{ textAlign: 'center', marginTop: '20px' }}>
          <button className="btn-secondary" onClick={() => setVisible((v) => v + 20)}>
            Load more ({filtered.length - visible} remaining)
          </button>
        </div>
      )}
    </div>
  );
}
