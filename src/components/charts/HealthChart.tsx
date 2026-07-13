import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from 'recharts';

const data = [
  { name: 'Healthy', value: 18, color: '#2bc98f' },
  { name: 'Watch', value: 4, color: '#f6a938' },
  { name: 'Critical', value: 2, color: '#f25f6b' },
];

export default function HealthChart() {
  return (
    <section className="chart-card" aria-labelledby="health-title">
      <header>
        <div>
          <span className="eyebrow">Fleet status</span>
          <h2 id="health-title">Model health</h2>
          <p>24 monitored endpoints.</p>
        </div>
        <span className="trend trend--good">95.8% SLA</span>
      </header>
      <div className="donut-layout">
        <div
          className="donut-chart"
          role="img"
          aria-label="18 healthy, 4 watch, and 2 critical model endpoints"
        >
          <ResponsiveContainer
            width="100%"
            height="100%"
            minWidth={140}
            minHeight={140}
            initialDimension={{ width: 152, height: 152 }}
          >
            <PieChart>
              <Pie
                data={data}
                dataKey="value"
                innerRadius={48}
                outerRadius={65}
                paddingAngle={4}
                stroke="none"
              >
                {data.map((item) => (
                  <Cell key={item.name} fill={item.color} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  background: 'var(--surface-raised)',
                  border: '1px solid var(--border)',
                  borderRadius: 10,
                  color: 'var(--text-primary)',
                }}
              />
            </PieChart>
          </ResponsiveContainer>
          <div>
            <strong>24</strong>
            <span>endpoints</span>
          </div>
        </div>
        <ul className="legend-list">
          {data.map((item) => (
            <li key={item.name}>
              <span style={{ background: item.color }} />
              <span>{item.name}</span>
              <strong>{item.value}</strong>
            </li>
          ))}
        </ul>
      </div>
      <a className="card-link" href="#/screen/analytics-model-health-overview">
        Review fleet health
      </a>
    </section>
  );
}
