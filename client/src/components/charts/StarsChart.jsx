import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from 'recharts';

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div
        style={{
          background: 'var(--bg-secondary)',
          border: '1px solid var(--border-default)',
          borderRadius: 'var(--radius-md)',
          padding: '10px 14px',
          fontSize: '0.83rem',
        }}
      >
        <div style={{ fontWeight: 600, marginBottom: 4 }}>{label}</div>
        <div style={{ color: 'var(--accent-yellow)' }}>
          ⭐ {payload[0].value} stars
        </div>
      </div>
    );
  }
  return null;
};

export default function StarsChart({ repos }) {
  const data = [...repos]
    .sort((a, b) => b.stargazers_count - a.stargazers_count)
    .slice(0, 10)
    .map((r) => ({
      name: r.name.length > 14 ? r.name.slice(0, 14) + '…' : r.name,
      fullName: r.name,
      stars: r.stargazers_count,
    }));

  if (data.length === 0 || data[0].stars === 0) {
    return (
      <div className="glass-card chart-card">
        <div className="chart-title">⭐ Top Repositories by Stars</div>
        <div className="empty-state">No starred repositories found.</div>
      </div>
    );
  }

  return (
    <div className="glass-card chart-card fade-in">
      <div className="chart-title">⭐ Top Repos by Stars</div>
      <ResponsiveContainer width="100%" height={260}>
        <BarChart data={data} margin={{ top: 5, right: 10, left: -20, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="var(--border-muted)" vertical={false} />
          <XAxis
            dataKey="name"
            tick={{ fill: 'var(--text-muted)', fontSize: 11 }}
            axisLine={false}
            tickLine={false}
          />
          <YAxis
            tick={{ fill: 'var(--text-muted)', fontSize: 11 }}
            axisLine={false}
            tickLine={false}
          />
          <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(88,166,255,0.05)' }} />
          <Bar dataKey="stars" radius={[4, 4, 0, 0]} maxBarSize={40}>
            {data.map((_, index) => (
              <Cell
                key={`cell-${index}`}
                fill={index === 0 ? '#f0883e' : index < 3 ? '#58a6ff' : '#3fb950'}
              />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
