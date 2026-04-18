import ScoreBadge from './ScoreBadge';

export default function ProfileCard({ profile, score, source }) {
  return (
    <div className="glass-card profile-card fade-in-up">
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'flex-start',
          flexWrap: 'wrap',
          gap: '24px',
        }}
      >
        {/* Left: Profile Info */}
        <div className="profile-header" style={{ flex: 1 }}>
          <a href={profile.html_url} target="_blank" rel="noopener noreferrer">
            <img
              className="profile-avatar"
              src={profile.avatar_url}
              alt={profile.login}
            />
          </a>

          <div className="profile-info">
            <div className="profile-name">{profile.name || profile.login}</div>
            <div className="profile-login">@{profile.login}</div>

            {profile.bio && <div className="profile-bio">{profile.bio}</div>}

            <div className="profile-meta">
              {profile.company && (
                <span>
                  <svg width="14" height="14" viewBox="0 0 16 16" fill="currentColor">
                    <path d="M1.5 14.25c0 .138.112.25.25.25H4v-1.25a.75.75 0 01.75-.75h2.5a.75.75 0 01.75.75v1.25h2.25a.25.25 0 00.25-.25V1.75a.25.25 0 00-.25-.25h-8.5a.25.25 0 00-.25.25v12.5zM15 14.25V3.75a.25.25 0 00-.25-.25H13v10.75a1.75 1.75 0 01-1.75 1.75H9.5a.25.25 0 01-.25-.25V13.5H6.75v2.25a.25.25 0 01-.25.25H1.75A1.75 1.75 0 010 14.25V1.75C0 .784.784 0 1.75 0h8.5C11.216 0 12 .784 12 1.75V3h2.25C15.216 3 16 3.784 16 4.75v9.5a1.75 1.75 0 01-1.75 1.75h-1a.25.25 0 01-.25-.25zM11 4h1v1h-1V4zm0 3h1v1h-1V7zm3-3h1v1h-1V4zm0 3h1v1h-1V7zM3 6H2V5h1v1zm0 3H2V8h1v1zm0 3H2v-1h1v1zm3-6H5V5h1v1zm0 3H5V8h1v1zm0 3H5v-1h1v1z" />
                  </svg>
                  {profile.company.replace('@', '')}
                </span>
              )}
              {profile.location && (
                <span>
                  <svg width="14" height="14" viewBox="0 0 16 16" fill="currentColor">
                    <path d="M11.536 3.464a5 5 0 010 7.072L8 14.07l-3.536-3.534a5 5 0 117.072-7.072v.001zm1.06 8.132a6.5 6.5 0 10-9.192 0l3.535 3.536a1.5 1.5 0 002.122 0l3.535-3.536zM8 9a2 2 0 100-4 2 2 0 000 4z" />
                  </svg>
                  {profile.location}
                </span>
              )}
              {profile.blog && (
                <span>
                  <svg width="14" height="14" viewBox="0 0 16 16" fill="currentColor">
                    <path d="M7.775 3.275a.75.75 0 001.06 1.06l1.25-1.25a2 2 0 112.83 2.83l-2.5 2.5a2 2 0 01-2.83 0 .75.75 0 00-1.06 1.06 3.5 3.5 0 004.95 0l2.5-2.5a3.5 3.5 0 00-4.95-4.95l-1.25 1.25zm-4.69 9.64a2 2 0 010-2.83l2.5-2.5a2 2 0 012.83 0 .75.75 0 001.06-1.06 3.5 3.5 0 00-4.95 0l-2.5 2.5a3.5 3.5 0 004.95 4.95l1.25-1.25a.75.75 0 00-1.06-1.06l-1.25 1.25a2 2 0 01-2.83 0z" />
                  </svg>
                  <a href={profile.blog.startsWith('http') ? profile.blog : `https://${profile.blog}`} target="_blank" rel="noopener noreferrer">
                    {profile.blog}
                  </a>
                </span>
              )}
              {profile.twitter_username && (
                <span>
                  <svg width="14" height="14" viewBox="0 0 16 16" fill="currentColor">
                    <path d="M5.026 15c6.038 0 9.341-5.003 9.341-9.334 0-.14 0-.282-.006-.422A6.685 6.685 0 0016 3.542a6.658 6.658 0 01-1.889.518 3.301 3.301 0 001.447-1.817 6.533 6.533 0 01-2.087.793A3.286 3.286 0 007.875 6.03a9.325 9.325 0 01-6.767-3.429 3.289 3.289 0 001.018 4.382A3.323 3.323 0 01.64 6.575v.045a3.288 3.288 0 002.632 3.218 3.203 3.203 0 01-.865.115 3.23 3.23 0 01-.614-.057 3.283 3.283 0 003.067 2.277A6.588 6.588 0 010 13.34a9.257 9.257 0 005.032 1.475" />
                  </svg>
                  @{profile.twitter_username}
                </span>
              )}
            </div>

            <div className="profile-stats">
              <div className="stat-pill">
                <svg width="14" height="14" viewBox="0 0 16 16" fill="currentColor">
                  <path d="M2 5.5a3.5 3.5 0 115.898 2.549 5.507 5.507 0 013.034 4.084.75.75 0 11-1.482.235 4.001 4.001 0 00-7.9 0 .75.75 0 01-1.482-.236A5.507 5.507 0 013.102 8.05 3.49 3.49 0 012 5.5zM11 4a3.001 3.001 0 012.22 5.018 5.01 5.01 0 012.56 3.012.749.749 0 01-.885.954.752.752 0 01-.549-.514 3.507 3.507 0 00-2.522-2.372.75.75 0 01-.574-.73v-.352a.75.75 0 01.416-.672A1.5 1.5 0 0011 5.5.75.75 0 0111 4zm-5.5-.5a2 2 0 100 4 2 2 0 000-4z" />
                </svg>
                <strong>{profile.followers?.toLocaleString()}</strong>
                <span>followers</span>
              </div>
              <div className="stat-pill">
                <strong>{profile.following?.toLocaleString()}</strong>
                <span>following</span>
              </div>
              <div className="stat-pill">
                <svg width="14" height="14" viewBox="0 0 16 16" fill="currentColor">
                  <path d="M2 2.5A2.5 2.5 0 014.5 0h8.75a.75.75 0 01.75.75v12.5a.75.75 0 01-.75.75h-2.5a.75.75 0 110-1.5h1.75v-2h-8a1 1 0 00-.714 1.7.75.75 0 01-1.072 1.05A2.495 2.495 0 012 11.5v-9z" />
                </svg>
                <strong>{profile.public_repos}</strong>
                <span>repos</span>
              </div>
              {profile.public_gists > 0 && (
                <div className="stat-pill">
                  <strong>{profile.public_gists}</strong>
                  <span>gists</span>
                </div>
              )}
            </div>

            <div className="profile-links" style={{ marginTop: '16px' }}>
              <a href={profile.html_url} target="_blank" rel="noopener noreferrer">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
                  <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z" />
                </svg>
                View on GitHub
              </a>
            </div>
          </div>
        </div>

        {/* Right: Score */}
        <ScoreBadge score={score} />
      </div>

      {source && (
        <div style={{ marginTop: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <span className={`source-badge ${source}`}>
            {source === 'cache' ? '⚡ Cached result' : '🔄 Live from GitHub API'}
          </span>
        </div>
      )}
    </div>
  );
}
