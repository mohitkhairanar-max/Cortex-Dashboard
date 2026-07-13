import { useId, useRef, useState, type CSSProperties, type KeyboardEvent } from 'react';
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { performanceSeries } from '../../mocks/data';
import { useDateRange } from '../../app/providers';

type Metric = 'requests' | 'accuracy' | 'latency';

const metricOptions: { key: Metric; label: string; color: string; unit: string }[] = [
  { key: 'requests', label: 'Requests', color: '#6d5dfc', unit: 'K' },
  { key: 'accuracy', label: 'Accuracy', color: '#18b6d9', unit: '%' },
  { key: 'latency', label: 'P95 latency', color: '#f6a938', unit: ' ms' },
];

export default function PerformanceChart() {
  const [metric, setMetric] = useState<Metric>('requests');
  const tabIdPrefix = useId();
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const { dateRange } = useDateRange();
  const selected = metricOptions.find((item) => item.key === metric)!;
  const data =
    dateRange === 'Last 7 days' ? performanceSeries.slice(-7) : performanceSeries;
  const latest = data[data.length - 1][metric];
  const previous = data[data.length - 2][metric];
  const delta = (((latest - previous) / previous) * 100).toFixed(1);
  const tabId = (item: Metric) => `${tabIdPrefix}-${item}-tab`;
  const panelId = (item: Metric) => `${tabIdPrefix}-${item}-panel`;
  const handleTabKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    let nextIndex: number | undefined;
    if (event.key === 'ArrowRight') nextIndex = (index + 1) % metricOptions.length;
    if (event.key === 'ArrowLeft')
      nextIndex = (index - 1 + metricOptions.length) % metricOptions.length;
    if (event.key === 'Home') nextIndex = 0;
    if (event.key === 'End') nextIndex = metricOptions.length - 1;
    if (nextIndex === undefined) return;

    event.preventDefault();
    setMetric(metricOptions[nextIndex].key);
    tabRefs.current[nextIndex]?.focus();
  };
  return (
    <section
      className="chart-card chart-card--wide"
      aria-labelledby="performance-title"
    >
      <header>
        <div>
          <span className="eyebrow">Inference performance</span>
          <h2 id="performance-title">Workspace throughput</h2>
          <p>Aggregated synthetic metrics from active model endpoints.</p>
        </div>
        <span
          className="badge badge--neutral"
          aria-label={`Active dashboard date range: ${dateRange}`}
        >
          {dateRange}
        </span>
      </header>
      <div
        className="chart-tabs"
        role="tablist"
        aria-label="Performance metric"
        aria-orientation="horizontal"
      >
        {metricOptions.map((item, index) => (
          <button
            role="tab"
            type="button"
            id={tabId(item.key)}
            aria-controls={panelId(item.key)}
            aria-selected={metric === item.key}
            tabIndex={metric === item.key ? 0 : -1}
            key={item.key}
            ref={(node) => {
              tabRefs.current[index] = node;
            }}
            onClick={() => setMetric(item.key)}
            onKeyDown={(event) => handleTabKeyDown(event, index)}
          >
            <span style={{ '--metric-color': item.color } as CSSProperties} />
            {item.label}
          </button>
        ))}
      </div>
      <div
        className="chart-tabpanel"
        role="tabpanel"
        id={panelId(metric)}
        aria-labelledby={tabId(metric)}
        tabIndex={0}
      >
        <div className="chart-stat">
          <strong>
            {metric === 'accuracy' ? latest.toFixed(1) : latest.toLocaleString()}
            {selected.unit}
          </strong>
          <span className={Number(delta) >= 0 ? 'trend--good' : 'trend--bad'}>
            {Number(delta) >= 0 ? '+' : ''}
            {delta}% vs prior day
          </span>
        </div>
        <div
          className="chart-wrap"
          role="img"
          aria-label={`${selected.label} trend for ${dateRange.toLowerCase()}, using ${data.length} synthetic daily samples, ending at ${latest}${selected.unit}`}
        >
          <ResponsiveContainer
            width="100%"
            height="100%"
            minWidth={300}
            minHeight={180}
            initialDimension={{ width: 800, height: 222 }}
          >
            <AreaChart data={data} margin={{ top: 8, right: 10, left: -12, bottom: 0 }}>
              <defs>
                <linearGradient id="metricGradient" x1="0" x2="0" y1="0" y2="1">
                  <stop offset="0%" stopColor={selected.color} stopOpacity={0.28} />
                  <stop offset="100%" stopColor={selected.color} stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid stroke="var(--chart-grid)" vertical={false} />
              <XAxis
                dataKey="date"
                axisLine={false}
                tickLine={false}
                tick={{ fill: 'var(--text-tertiary)', fontSize: 11 }}
              />
              <YAxis
                axisLine={false}
                tickLine={false}
                tick={{ fill: 'var(--text-tertiary)', fontSize: 11 }}
                domain={metric === 'accuracy' ? [90, 100] : ['auto', 'auto']}
              />
              <Tooltip
                contentStyle={{
                  background: 'var(--surface-raised)',
                  border: '1px solid var(--border)',
                  borderRadius: 10,
                  boxShadow: 'var(--shadow-md)',
                  color: 'var(--text-primary)',
                }}
                formatter={(value) => [
                  `${Number(value).toLocaleString()}${selected.unit}`,
                  selected.label,
                ]}
              />
              <Area
                type="monotone"
                dataKey={metric}
                stroke={selected.color}
                strokeWidth={2.5}
                fill="url(#metricGradient)"
                activeDot={{ r: 5, strokeWidth: 3, stroke: 'var(--surface)' }}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
        <details className="chart-summary">
          <summary>View accessible data summary</summary>
          <p>
            {selected.label} rose from {data[0][metric]}
            {selected.unit} on {data[0].date} to {latest}
            {selected.unit} on {data[data.length - 1].date}. The highest value in this
            range is {Math.max(...data.map((item) => Number(item[metric])))}
            {selected.unit}.
          </p>
        </details>
      </div>
    </section>
  );
}
