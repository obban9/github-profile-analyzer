import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';

const COLORS = [
  '#58a6ff', '#3fb950', '#f78166', '#bc8cff', '#e3b341',
  '#79c0ff', '#56d364', '#ffa657', '#d2a8ff', '#e3b341',
  '#8b949e', '#f0883e', '#a5d6ff', '#7ee787',
];

const CustomTooltip = ({ active, payload }) => {
  if (active && payload && payload.length) {
    const { name, value, percent } = payload[0];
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
        <div style={{ fontWeight: 600, marginBottom: 4 }}>{name}</div>
        <div style={{ color: 'var(--text-secondary)' }}>
          {(value / 1024).toFixed(1)} KB &nbsp;·&nbsp; {(percent * 100).toFixed(1)}%
        </div>
      </div>
    );
  }
  return null;
};

export default function LanguageChart({ languages }) {
  const data = Object.entries(languages)
    .sort(([, a], [, b]) => b - a)
    .slice(0, 10)
    .map(([name, value]) => ({ name, value }));

  if (data.length === 0) {
    return (
      <div className="glass-card chart-card">
        <div className="chart-title">🌐 Language Distribution</div>
        <div className="empty-state">No language data available.</div>
      </div>
    );
  }

  const total = data.reduce((acc, d) => acc + d.value, 0);

  return (
    <div className="glass-card chart-card fade-in">
      <div className="chart-title">🌐 Language Distribution</div>
      <ResponsiveContainer width="100%" height={260}>
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            innerRadius={55}
            outerRadius={90}
            paddingAngle={3}
            dataKey="value"
          >
            {data.map((entry, index) => (
              <Cell
                key={`cell-${index}`}
                fill={COLORS[index % COLORS.length]}
                strokeWidth={0}
              />
            ))}
          </Pie>
          <Tooltip content={<CustomTooltip />} />
          <Legend
            formatter={(value) => (
              <span style={{ color: 'var(--text-secondary)', fontSize: '0.78rem' }}>{value}</span>
            )}
          />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}
