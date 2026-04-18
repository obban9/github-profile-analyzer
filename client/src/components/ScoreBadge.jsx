import { useEffect, useRef, useState } from 'react';

const TIER_CONFIG = {
  Elite:        { min: 750, color: '#f0883e', label: 'Elite' },
  Advanced:     { min: 400, color: '#3fb950', label: 'Advanced' },
  Intermediate: { min: 150, color: '#58a6ff', label: 'Intermediate' },
  Beginner:     { min: 0,   color: '#8b949e', label: 'Beginner' },
};

const getTier = (score) => {
  if (score >= 750) return TIER_CONFIG.Elite;
  if (score >= 400) return TIER_CONFIG.Advanced;
  if (score >= 150) return TIER_CONFIG.Intermediate;
  return TIER_CONFIG.Beginner;
};

export default function ScoreBadge({ score = 0 }) {
  const [animatedScore, setAnimatedScore] = useState(0);
  const animRef = useRef(null);

  const tier = getTier(score);
  const radius = 50;
  const circumference = 2 * Math.PI * radius;
  const progress = Math.min(score / 1000, 1);
  const offset = circumference - progress * circumference;

  useEffect(() => {
    const duration = 1500;
    const start = performance.now();
    const animate = (now) => {
      const elapsed = now - start;
      const p = Math.min(elapsed / duration, 1);
      // ease out cubic
      const eased = 1 - Math.pow(1 - p, 3);
      setAnimatedScore(Math.round(eased * score));
      if (p < 1) animRef.current = requestAnimationFrame(animate);
    };
    animRef.current = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animRef.current);
  }, [score]);

  return (
    <div className="score-section">
      <div className="score-ring">
        <svg viewBox="0 0 120 120">
          <circle
            className="score-bg-circle"
            cx="60"
            cy="60"
            r={radius}
          />
          <circle
            className="score-circle"
            cx="60"
            cy="60"
            r={radius}
            stroke={tier.color}
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            style={{
              transformOrigin: 'center',
              transform: 'rotate(-90deg)',
              transition: 'stroke-dashoffset 1.5s cubic-bezier(0.4,0,0.2,1)',
            }}
          />
        </svg>
        <div className="score-value">
          <span className="score-number" style={{ color: tier.color }}>
            {animatedScore}
          </span>
          <span className="score-max">/1000</span>
        </div>
      </div>

      <div
        className="score-tier"
        style={{
          color: tier.color,
          borderColor: tier.color,
          background: `${tier.color}18`,
        }}
      >
        {tier.label}
      </div>

      <div
        style={{
          fontSize: '0.72rem',
          color: 'var(--text-muted)',
          textAlign: 'center',
          marginTop: '4px',
        }}
      >
        Profile Score
      </div>
    </div>
  );
}
