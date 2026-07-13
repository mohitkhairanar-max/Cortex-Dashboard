import { useState } from 'react';
import {
  Activity,
  ArrowRight,
  Bot,
  CircleDollarSign,
  Download,
  Gauge,
  Plus,
  Sparkles,
  Zap,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import PageHeader from '../components/common/PageHeader';
import KpiCard from '../components/data-display/KpiCard';
import ModelTable from '../components/data-display/ModelTable';
import PerformanceChart from '../components/charts/PerformanceChart';
import CostChart from '../components/charts/CostChart';
import HealthChart from '../components/charts/HealthChart';
import Modal from '../components/overlays/Modal';
import { alerts, auditLogs } from '../mocks/data';
import { useToast } from '../app/providers';

export default function OverviewPage() {
  const [favourite, setFavourite] = useState(true);
  const [reportOpen, setReportOpen] = useState(false);
  const [reportType, setReportType] = useState('Executive summary');
  const { toast } = useToast();
  const createReport = () => {
    setReportOpen(false);
    toast(
      'Report generation started',
      `${reportType} will be ready in the Reports library shortly.`,
      'success',
    );
  };
  return (
    <div className="page">
      <PageHeader
        eyebrow="Executive overview"
        title="Good morning, Mohit"
        description="Your AI portfolio is stable. Two signals need attention across 24 monitored endpoints."
        favourite={favourite}
        onFavourite={() => {
          setFavourite((current) => !current);
          toast(
            favourite ? 'Removed from favourites' : 'Added to favourites',
            'Your dashboard preference was saved on this device.',
            'info',
          );
        }}
        actions={
          <>
            <button
              className="button button--secondary"
              type="button"
              onClick={() =>
                toast(
                  'Snapshot exported',
                  'The current dashboard summary was prepared as demo data.',
                  'success',
                )
              }
            >
              <Download size={16} />
              Export
            </button>
            <button
              className="button button--primary"
              type="button"
              onClick={() => setReportOpen(true)}
            >
              <Sparkles size={16} />
              Generate report
            </button>
          </>
        }
      />
      <div className="page__body">
        <section className="insight-banner" aria-label="Cortex insight">
          <span className="insight-banner__icon">
            <Sparkles size={18} aria-hidden="true" />
          </span>
          <div>
            <strong>Cortex insight</strong>
            <p>
              Support Copilot latency increased 18% after yesterday’s release. Traffic
              shifting can restore the 400 ms objective.
            </p>
          </div>
          <Link to="/screen/monitoring-model-degradation">
            Review signal <ArrowRight size={15} />
          </Link>
        </section>
        <section className="kpi-grid" aria-label="Key performance indicators">
          <KpiCard
            label="Inference requests"
            value="9.42M"
            change="12.4%"
            trend="up"
            detail="vs previous period"
            icon={Zap}
            accent="indigo"
          />
          <KpiCard
            label="Healthy models"
            value="18 / 24"
            change="2 recovered"
            trend="up"
            detail="in the last 24h"
            icon={Bot}
            accent="emerald"
          />
          <KpiCard
            label="P95 latency"
            value="138 ms"
            change="8.6%"
            trend="down"
            detail="faster than target"
            icon={Gauge}
            accent="cyan"
          />
          <KpiCard
            label="Estimated spend"
            value="$57.7K"
            change="2.1%"
            trend="down"
            detail="below forecast"
            icon={CircleDollarSign}
            accent="amber"
          />
        </section>
        <section className="dashboard-grid dashboard-grid--primary">
          <PerformanceChart />
          <HealthChart />
        </section>
        <section className="dashboard-grid dashboard-grid--secondary">
          <CostChart />
          <section className="feed-card" aria-labelledby="signals-title">
            <header>
              <div>
                <span className="eyebrow">Requires attention</span>
                <h2 id="signals-title">Active signals</h2>
              </div>
              <Link to="/screen/alerts-centre">View all</Link>
            </header>
            <div className="signal-list">
              {alerts.slice(0, 3).map((alert) => (
                <Link to="/screen/alert-details" key={alert.id}>
                  <span
                    className={`severity-icon severity-icon--${alert.severity.toLowerCase()}`}
                  >
                    <Activity size={15} />
                  </span>
                  <span>
                    <strong>{alert.title}</strong>
                    <small>
                      {alert.model} · {alert.createdAt}
                    </small>
                  </span>
                  <span
                    className={`severity-label severity-label--${alert.severity.toLowerCase()}`}
                  >
                    {alert.severity}
                  </span>
                </Link>
              ))}
            </div>
          </section>
          <section className="feed-card" aria-labelledby="activity-title">
            <header>
              <div>
                <span className="eyebrow">Workspace</span>
                <h2 id="activity-title">Recent activity</h2>
              </div>
              <Link to="/screen/audit-logs">Audit log</Link>
            </header>
            <div className="activity-list">
              {auditLogs.slice(0, 3).map((item) => (
                <div key={item.id}>
                  <span className="activity-avatar">
                    {item.actor === 'System'
                      ? 'C'
                      : item.actor
                          .split(' ')
                          .map((word) => word[0])
                          .join('')}
                  </span>
                  <span>
                    <strong>{item.actor}</strong>
                    <p>
                      {item.action} <b>{item.target}</b>
                    </p>
                    <small>{item.time}</small>
                  </span>
                </div>
              ))}
            </div>
          </section>
        </section>
        <ModelTable compact />
      </div>
      <Modal
        open={reportOpen}
        onClose={() => setReportOpen(false)}
        title="Generate executive report"
        description="Create a shareable report from the current synthetic workspace snapshot."
        footer={
          <>
            <button
              className="button button--secondary"
              type="button"
              onClick={() => setReportOpen(false)}
            >
              Cancel
            </button>
            <button
              className="button button--primary"
              type="button"
              onClick={createReport}
            >
              <Plus size={16} />
              Generate report
            </button>
          </>
        }
      >
        <label className="field">
          <span>Report type</span>
          <select
            value={reportType}
            onChange={(event) => setReportType(event.target.value)}
          >
            <option>Executive summary</option>
            <option>Model health briefing</option>
            <option>Cost and usage review</option>
            <option>Responsible AI review</option>
          </select>
          <small>
            The report uses only the mock data visible in this demonstration.
          </small>
        </label>
        <div className="report-preview">
          <span className="report-preview__icon">CX</span>
          <div>
            <strong>{reportType}</strong>
            <p>Northstar AI · Last 30 days · PDF preview</p>
          </div>
        </div>
      </Modal>
    </div>
  );
}
