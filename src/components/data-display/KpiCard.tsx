import type { LucideIcon } from 'lucide-react';
import { ArrowDownRight, ArrowUpRight, Minus } from 'lucide-react';

interface KpiCardProps {
  label: string;
  value: string;
  change: string;
  trend: 'up' | 'down' | 'flat';
  favourable?: boolean;
  detail: string;
  icon: LucideIcon;
  accent?: 'indigo' | 'cyan' | 'emerald' | 'amber';
}

export default function KpiCard({
  label,
  value,
  change,
  trend,
  favourable = true,
  detail,
  icon: Icon,
  accent = 'indigo',
}: KpiCardProps) {
  const TrendIcon =
    trend === 'up' ? ArrowUpRight : trend === 'down' ? ArrowDownRight : Minus;
  return (
    <article className={`kpi-card kpi-card--${accent}`}>
      <div className="kpi-card__top">
        <span>{label}</span>
        <span className="kpi-card__icon">
          <Icon size={18} aria-hidden="true" />
        </span>
      </div>
      <strong className="kpi-card__value">{value}</strong>
      <div className="kpi-card__bottom">
        <span className={`trend ${favourable ? 'trend--good' : 'trend--bad'}`}>
          <TrendIcon size={14} aria-hidden="true" />
          {change}
        </span>
        <span>{detail}</span>
      </div>
    </article>
  );
}
