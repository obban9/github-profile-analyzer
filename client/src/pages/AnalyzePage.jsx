import { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { fetchUserData } from '../services/api';
import ProfileCard from '../components/ProfileCard';
import RepoList from '../components/RepoList';
import LanguageChart from '../components/charts/LanguageChart';
import StarsChart from '../components/charts/StarsChart';

function LoadingSkeleton() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      <div className="glass-card skeleton-profile">
        <div className="skeleton skeleton-avatar" />
        <div className="skeleton-lines">
          <div className="skeleton skeleton-line" style={{ width: '40%' }} />
          <div className="skeleton skeleton-line" style={{ width: '25%' }} />
          <div className="skeleton skeleton-line" style={{ width: '70%' }} />
          <div className="skeleton skeleton-line" style={{ width: '55%' }} />
        </div>
      </div>
      <div className="charts-grid">
        <div className="glass-card" style={{ height: '310px' }} />
        <div className="glass-card" style={{ height: '310px' }} />
      </div>
      <div className="glass-card" style={{ height: '200px' }} />
    </div>
  );
}

export default function AnalyzePage() {
  const { username } = useParams();
  const navigate = useNavigate();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!username) return;
    setLoading(true);
    setError(null);
    setData(null);

    fetchUserData(username)
      .then(setData)
      .catch((err) => {
        const msg =
          err.response?.data?.error ||
          err.message ||
          'Failed to fetch data. Please try again.';
        setError(msg);
      })
      .finally(() => setLoading(false));
  }, [username]);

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
        <Link to="/" className="navbar-brand" style={{ textDecoration: 'none' }}>
          <svg width="28" height="28" viewBox="0 0 16 16" fill="currentColor">
            <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z" />
          </svg>
          ProfileAnalyzer
        </Link>
        <button className="btn-secondary" onClick={() => navigate('/')}>
          ← New Search
        </button>
      </nav>

      <div className="analyze-page">
        <div className="analyze-header">
          <div className="analyze-title">
            Analyzing <strong style={{ color: 'var(--text-primary)' }}>@{username}</strong>
          </div>
        </div>

        {loading && <LoadingSkeleton />}

        {error && (
          <div className="error-banner">
            <svg width="18" height="18" viewBox="0 0 16 16" fill="currentColor">
              <path d="M6.457 1.047c.659-1.234 2.427-1.234 3.086 0l6.082 11.378A1.75 1.75 0 0114.082 15H1.918a1.75 1.75 0 01-1.543-2.575L6.457 1.047zM8 6a.75.75 0 01.75.75v3.5a.75.75 0 01-1.5 0v-3.5A.75.75 0 018 6zm0 8a1 1 0 110-2 1 1 0 010 2z" />
            </svg>
            {error}
            <button
              className="btn-secondary"
              style={{ marginLeft: 'auto', fontSize: '0.8rem' }}
              onClick={() => navigate('/')}
            >
              Go back
            </button>
          </div>
        )}

        {data && (
          <>
            <ProfileCard
              profile={data.profile}
              score={data.score}
              source={data.source}
            />

            <div className="charts-grid">
              <LanguageChart languages={data.languages || {}} />
              <StarsChart repos={data.repos || []} />
            </div>

            <RepoList repos={data.repos || []} />
          </>
        )}
      </div>
    </div>
  );
}
