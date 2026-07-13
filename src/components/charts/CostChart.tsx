import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { costByModel } from '../../mocks/data';

export default function CostChart() {
  return (
    <section className="chart-card" aria-labelledby="cost-title">
      <header>
        <div>
          <span className="eyebrow">Efficiency</span>
          <h2 id="cost-title">Cost by model</h2>
          <p>Estimated July inference spend.</p>
        </div>
        <span className="status-pill status-pill--success">
          <span />
          Within budget
        </span>
      </header>
      <div
        className="mini-chart"
        role="img"
        aria-label="Bar chart of estimated cost by model; Support Copilot is highest at 14,960 dollars"
      >
        <ResponsiveContainer
          width="100%"
          height="100%"
          minWidth={260}
          minHeight={160}
          initialDimension={{ width: 420, height: 180 }}
        >
          <BarChart
            data={costByModel}
            layout="vertical"
            margin={{ top: 5, right: 8, bottom: 0, left: 7 }}
          >
            <CartesianGrid stroke="var(--chart-grid)" horizontal={false} />
            <XAxis type="number" hide />
            <YAxis
              dataKey="name"
              type="category"
              axisLine={false}
              tickLine={false}
              width={90}
              tick={{ fill: 'var(--text-secondary)', fontSize: 10 }}
              tickFormatter={(value: string) => value.split(' ')[0]}
            />
            <Tooltip
              cursor={{ fill: 'var(--surface-hover)' }}
              contentStyle={{
                background: 'var(--surface-raised)',
                border: '1px solid var(--border)',
                borderRadius: 10,
                color: 'var(--text-primary)',
              }}
              formatter={(value) => [
                `$${Number(value).toLocaleString()}`,
                'Estimated cost',
              ]}
            />
            <Bar dataKey="cost" fill="#6d5dfc" radius={[0, 5, 5, 0]} barSize={10} />
          </BarChart>
        </ResponsiveContainer>
      </div>
      <div className="chart-footer-stat">
        <span>
          <strong>$57.7K</strong> month to date
        </span>
        <span>
          <strong>68%</strong> of budget
        </span>
      </div>
    </section>
  );
}
