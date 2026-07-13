import {
  useEffect,
  useMemo,
  useState,
  type KeyboardEvent,
  type ReactNode,
} from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import {
  Activity,
  AlertTriangle,
  ArrowDownUp,
  ArrowRight,
  BarChart3,
  Blocks,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  CircleDashed,
  Clock3,
  Copy,
  Database,
  Download,
  FileText,
  Gauge,
  Grid3X3,
  Layers3,
  LoaderCircle,
  LockKeyhole,
  Mail,
  PanelTop,
  Pause,
  Play,
  Plus,
  RefreshCw,
  Search,
  Settings2,
  ShieldCheck,
  Sparkles,
  UploadCloud,
  UserRound,
} from 'lucide-react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { useToast } from '../app/providers';
import PerformanceChart from '../components/charts/PerformanceChart';
import Brand from '../components/common/Brand';
import DemoBadge from '../components/common/DemoBadge';
import PageHeader from '../components/common/PageHeader';
import ModelTable from '../components/data-display/ModelTable';
import Modal from '../components/overlays/Modal';
import {
  alerts,
  auditLogs,
  datasets,
  experiments,
  integrations,
  models,
  predictions,
  reports,
  teamMembers,
} from '../mocks/data';
import type { ScreenInventoryItem, ScreenMetric } from '../mocks/screenInventory';

export interface ScreenPageProps {
  screen: ScreenInventoryItem;
}

type ViewState = 'ready' | 'loading' | 'empty' | 'error';
type ScreenActionHandler = (action: string) => void;

interface PanelProps {
  screen: ScreenInventoryItem;
  onAction: ScreenActionHandler;
}

interface DemoRow {
  id: string;
  name: string;
  detail: string;
  value: string;
  status: string;
}

interface DemoTableLabels {
  record: string;
  context: string;
  value: string;
  status: string;
}

interface DemoCard {
  id: string;
  title: string;
  detail: string;
  value: string;
  status: string;
}

const formSchema = z.object({
  primary: z.string().trim().min(2, 'Enter at least 2 characters.'),
  secondary: z.string().trim().min(3, 'Enter at least 3 characters.'),
  notes: z.string().trim().max(240, 'Keep notes to 240 characters or fewer.'),
});

type DemoFormValues = z.infer<typeof formSchema>;

const metricIcons = [Gauge, Activity, Database] as const;

function metricAccent(metric: ScreenMetric) {
  if (metric.tone === 'positive') return 'emerald';
  if (metric.tone === 'warning' || metric.tone === 'critical') return 'amber';
  if (metric.tone === 'info') return 'cyan';
  return 'indigo';
}

function MetricsStrip({ screen }: { screen: ScreenInventoryItem }) {
  return (
    <section className="screen-metrics kpi-grid" aria-label={`${screen.name} metrics`}>
      {screen.metrics.map((metric, index) => {
        const Icon = metricIcons[index % metricIcons.length];
        return (
          <article
            className={`kpi-card kpi-card--${metricAccent(metric)}`}
            key={metric.label}
          >
            <div className="kpi-card__top">
              <span>{metric.label}</span>
              <span className="kpi-card__icon">
                <Icon size={18} aria-hidden="true" />
              </span>
            </div>
            <strong className="kpi-card__value">{metric.value}</strong>
            <div className="kpi-card__bottom">
              <span>{metric.context ?? 'Current demo workspace snapshot'}</span>
            </div>
          </article>
        );
      })}
    </section>
  );
}

function getFormProfile(screen: ScreenInventoryItem) {
  if (screen.id === 'auth-sign-in') {
    return {
      icon: LockKeyhole,
      primaryLabel: 'Work email',
      primaryType: 'email',
      primaryPlaceholder: 'mohit@demo.cortex',
      secondaryLabel: 'Password',
      secondaryType: 'password',
      secondaryPlaceholder: 'Enter your demo password',
      noteLabel: 'Session note (optional)',
    } as const;
  }
  if (screen.id === 'auth-forgot-password') {
    return {
      icon: Mail,
      primaryLabel: 'Account email',
      primaryType: 'email',
      primaryPlaceholder: 'mohit@demo.cortex',
      secondaryLabel: 'Workspace',
      secondaryType: 'text',
      secondaryPlaceholder: 'Northstar AI',
      noteLabel: 'Recovery context (optional)',
    } as const;
  }
  if (screen.id === 'auth-multi-factor-verification') {
    return {
      icon: ShieldCheck,
      primaryLabel: 'Verification code',
      primaryType: 'text',
      primaryPlaceholder: '123456',
      secondaryLabel: 'Trusted device name',
      secondaryType: 'text',
      secondaryPlaceholder: "Mohit's workstation",
      noteLabel: 'Security note (optional)',
    } as const;
  }
  if (screen.id.includes('upload')) {
    return {
      icon: UploadCloud,
      primaryLabel: 'Demo file name',
      primaryType: 'text',
      primaryPlaceholder: 'evaluation-batch.csv',
      secondaryLabel: 'Target model or dataset',
      secondaryType: 'text',
      secondaryPlaceholder: 'Churn Sentinel',
      noteLabel: 'Import notes (optional)',
    } as const;
  }
  if (screen.id.includes('feedback')) {
    return {
      icon: UserRound,
      primaryLabel: 'Corrected outcome',
      primaryType: 'text',
      primaryPlaceholder: 'Low churn risk',
      secondaryLabel: 'Review reason',
      secondaryType: 'text',
      secondaryPlaceholder: 'Missing recent activity signal',
      noteLabel: 'Reviewer note (optional)',
    } as const;
  }
  if (screen.id.includes('alert')) {
    return {
      icon: AlertTriangle,
      primaryLabel: 'Signal',
      primaryType: 'text',
      primaryPlaceholder: 'P95 latency',
      secondaryLabel: 'Threshold',
      secondaryType: 'text',
      secondaryPlaceholder: 'Greater than 400 ms for 5 minutes',
      noteLabel: 'Runbook note (optional)',
    } as const;
  }
  if (screen.id.includes('experiment')) {
    return {
      icon: Sparkles,
      primaryLabel: 'Experiment objective',
      primaryType: 'text',
      primaryPlaceholder: 'Improve recall without increasing latency',
      secondaryLabel: 'Evaluation dataset',
      secondaryType: 'text',
      secondaryPlaceholder: 'Customer Signals v2026.07',
      noteLabel: 'Experiment hypothesis (optional)',
    } as const;
  }
  return {
    icon: Settings2,
    primaryLabel: `${screen.name} name`,
    primaryType: 'text',
    primaryPlaceholder: screen.name,
    secondaryLabel: 'Owner or scope',
    secondaryType: 'text',
    secondaryPlaceholder: 'AI Operations',
    noteLabel: 'Implementation note (optional)',
  } as const;
}

function FormPanel({ screen, onAction }: PanelProps) {
  const profile = getFormProfile(screen);
  const Icon = profile.icon;
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<DemoFormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: { primary: '', secondary: '', notes: '' },
  });

  const submit = handleSubmit(() => onAction(screen.actions[0]));
  const isAuth = screen.group === 'Authentication & onboarding';

  return (
    <section
      className={`screen-form-layout ${isAuth ? 'screen-form-layout--auth' : ''}`}
      aria-labelledby={`${screen.id}-form-title`}
    >
      <div className="screen-form-intro">
        <span className="screen-form-intro__icon">
          <Icon size={24} aria-hidden="true" />
        </span>
        <span className="eyebrow">
          {isAuth ? 'Secure demo access' : 'Validated workflow'}
        </span>
        <h2 id={`${screen.id}-form-title`}>{screen.name}</h2>
        <p>{screen.description}</p>
        <div className="screen-form-trust">
          <ShieldCheck size={17} aria-hidden="true" />
          <span>
            This frontend demonstration stores no credentials and submits no private
            data.
          </span>
        </div>
      </div>
      <form className="screen-form-card" onSubmit={submit}>
        <label className="field">
          <span>{profile.primaryLabel}</span>
          <input
            type={profile.primaryType}
            placeholder={profile.primaryPlaceholder}
            aria-invalid={Boolean(errors.primary)}
            aria-describedby={errors.primary ? `${screen.id}-primary-error` : undefined}
            {...register('primary')}
          />
          {errors.primary && (
            <small
              className="field-error"
              id={`${screen.id}-primary-error`}
              role="alert"
            >
              {errors.primary.message}
            </small>
          )}
        </label>
        <label className="field">
          <span>{profile.secondaryLabel}</span>
          <input
            type={profile.secondaryType}
            placeholder={profile.secondaryPlaceholder}
            aria-invalid={Boolean(errors.secondary)}
            aria-describedby={
              errors.secondary ? `${screen.id}-secondary-error` : undefined
            }
            {...register('secondary')}
          />
          {errors.secondary && (
            <small
              className="field-error"
              id={`${screen.id}-secondary-error`}
              role="alert"
            >
              {errors.secondary.message}
            </small>
          )}
        </label>
        <label className="field">
          <span>{profile.noteLabel}</span>
          <textarea rows={3} {...register('notes')} />
          {errors.notes && (
            <small className="field-error" role="alert">
              {errors.notes.message}
            </small>
          )}
        </label>
        {isAuth && (
          <label className="screen-checkbox-row">
            <input type="checkbox" defaultChecked />
            <span>Keep this demo session active on this device</span>
          </label>
        )}
        <button
          className="button button--primary button--large"
          type="submit"
          disabled={isSubmitting}
        >
          {isSubmitting ? (
            <LoaderCircle size={17} aria-hidden="true" />
          ) : (
            <Check size={17} aria-hidden="true" />
          )}
          {screen.actions[0]}
        </button>
        <div className="screen-form-secondary-actions">
          {screen.actions.slice(1).map((action) => (
            <button
              className="text-button"
              type="button"
              key={action}
              onClick={() => onAction(action)}
            >
              {action}
            </button>
          ))}
        </div>
      </form>
    </section>
  );
}

function WizardPanel({ screen, onAction }: PanelProps) {
  const onboardingSteps = [
    'Workspace profile',
    'Invite collaborators',
    'Data connection',
    'Ready to explore',
  ];
  const integrationSteps = [
    'Connection details',
    'Scope access',
    'Test connection',
    'Activate sync',
  ];
  const steps = screen.id.includes('integration') ? integrationSteps : onboardingSteps;
  const initialStep =
    screen.id === 'onboarding-invite-team'
      ? 1
      : screen.id === 'onboarding-connect-data-source'
        ? 2
        : 0;
  const [step, setStep] = useState(initialStep);
  const progress = Math.round(((step + 1) / steps.length) * 100);

  return (
    <section className="screen-wizard" aria-labelledby={`${screen.id}-wizard-title`}>
      <aside className="screen-wizard__steps" aria-label="Setup progress">
        <span className="eyebrow">Guided setup</span>
        <h2 id={`${screen.id}-wizard-title`}>{screen.name}</h2>
        <ol>
          {steps.map((item, index) => (
            <li
              key={item}
              className={
                index === step ? 'is-active' : index < step ? 'is-complete' : ''
              }
            >
              <button
                type="button"
                onClick={() => setStep(index)}
                aria-current={index === step ? 'step' : undefined}
              >
                <span>{index < step ? <Check size={14} /> : index + 1}</span>
                <strong>{item}</strong>
              </button>
            </li>
          ))}
        </ol>
      </aside>
      <div className="screen-wizard__panel">
        <div className="screen-wizard__progress">
          <span>
            Step {step + 1} of {steps.length}
          </span>
          <strong>{progress}%</strong>
          <progress value={progress} max={100}>
            {progress}%
          </progress>
        </div>
        <span className="eyebrow">{steps[step]}</span>
        <h3>Configure {steps[step].toLowerCase()}</h3>
        <p>{screen.description}</p>
        <div className="screen-wizard__fields">
          <label className="field">
            <span>{steps[step]} label</span>
            <input
              defaultValue={step === 0 ? 'Northstar AI' : ''}
              placeholder={`Enter ${steps[step].toLowerCase()}`}
            />
          </label>
          <label className="field">
            <span>Environment</span>
            <select defaultValue="Demo workspace">
              <option>Demo workspace</option>
              <option>Sandbox</option>
              <option disabled>Production (not connected)</option>
            </select>
          </label>
        </div>
        <footer className="screen-wizard__actions">
          <button
            className="button button--secondary"
            type="button"
            disabled={step === 0}
            onClick={() => setStep((current) => Math.max(0, current - 1))}
          >
            <ChevronLeft size={16} />
            Back
          </button>
          <button
            className="button button--primary"
            type="button"
            onClick={() => {
              if (step === steps.length - 1) onAction(screen.actions[0]);
              else setStep((current) => Math.min(steps.length - 1, current + 1));
            }}
          >
            {step === steps.length - 1 ? screen.actions[0] : 'Continue'}
            <ChevronRight size={16} />
          </button>
        </footer>
      </div>
    </section>
  );
}

function buildRows(screen: ScreenInventoryItem): DemoRow[] {
  if (screen.id === 'dataset-schema') {
    return [
      {
        id: 'customer_id',
        name: 'customer_id',
        detail: 'UUID - required',
        value: '100% unique',
        status: 'Restricted',
      },
      {
        id: 'last_active_at',
        name: 'last_active_at',
        detail: 'Timestamp - nullable',
        value: '0.8% null',
        status: 'Internal',
      },
      {
        id: 'plan_tier',
        name: 'plan_tier',
        detail: 'String - required',
        value: '4 distinct',
        status: 'Internal',
      },
      {
        id: 'churn_label',
        name: 'churn_label',
        detail: 'Boolean - nullable',
        value: '12.4% true',
        status: 'Sensitive',
      },
    ];
  }
  if (screen.id === 'dataset-preview') {
    return [
      {
        id: 'row-04821',
        name: 'CUS-••4821',
        detail: 'APAC - Enterprise',
        value: 'Active 3 min ago',
        status: 'Low risk',
      },
      {
        id: 'row-04822',
        name: 'CUS-••4822',
        detail: 'EMEA - Growth',
        value: 'Active 2 days ago',
        status: 'Medium risk',
      },
      {
        id: 'row-04823',
        name: 'CUS-••4823',
        detail: 'AMER - Starter',
        value: 'Active 18 days ago',
        status: 'High risk',
      },
      {
        id: 'row-04824',
        name: 'CUS-••4824',
        detail: 'EMEA - Enterprise',
        value: 'Active 1 hour ago',
        status: 'Low risk',
      },
    ];
  }
  if (screen.id === 'dataset-validation-issues') {
    return [
      {
        id: 'VAL-204',
        name: 'Email format validity',
        detail: 'contact_email - Data Quality',
        value: '4,218 rows (0.015%)',
        status: 'Critical',
      },
      {
        id: 'VAL-198',
        name: 'Future timestamp check',
        detail: 'last_active_at - Platform Data',
        value: '18,402 rows (0.064%)',
        status: 'High',
      },
      {
        id: 'VAL-184',
        name: 'Accepted plan tier',
        detail: 'plan_tier - Revenue Data',
        value: '1,106 rows (0.004%)',
        status: 'Medium',
      },
      {
        id: 'VAL-177',
        name: 'Customer ID uniqueness',
        detail: 'customer_id - Data Platform',
        value: '92 duplicate rows',
        status: 'Investigating',
      },
    ];
  }
  if (screen.id === 'pipelines-list') {
    return [
      {
        id: 'pipe-201',
        name: 'Retrain Churn Sentinel',
        detail: 'Priya Rao - Weekly Monday 02:00',
        value: 'Succeeded - 26m 44s',
        status: 'Healthy',
      },
      {
        id: 'pipe-202',
        name: 'Refresh customer features',
        detail: 'Data Platform - Every 6 hours',
        value: 'Failed - Validate schema',
        status: 'Failed',
      },
      {
        id: 'pipe-203',
        name: 'Evaluate Support Copilot',
        detail: 'Jon Bell - Daily 05:30',
        value: 'Succeeded - 41m 08s',
        status: 'Healthy',
      },
      {
        id: 'pipe-204',
        name: 'Publish risk features',
        detail: 'Trust Platform - On demand',
        value: 'Running - step 4 of 6',
        status: 'Running',
      },
    ];
  }
  if (screen.group === 'Predictions') {
    return predictions.map((item) => ({
      id: item.id,
      name: item.id,
      detail: item.model,
      value: `${Math.round(item.confidence * 100)}% confidence`,
      status: item.reviewed ? 'Reviewed' : 'Awaiting review',
    }));
  }
  if (screen.group === 'Datasets') {
    return datasets.map((item) => ({
      id: item.id,
      name: item.name,
      detail: `${item.type} - ${item.owner}`,
      value: `${item.quality.toFixed(1)} quality`,
      status: item.status,
    }));
  }
  if (screen.group === 'Experiments & pipelines') {
    return experiments.map((item) => ({
      id: item.id,
      name: item.name,
      detail: `${item.model} - ${item.owner}`,
      value: `${item.runs} runs`,
      status: item.status,
    }));
  }
  if (screen.id.includes('alert')) {
    return alerts.map((item) => ({
      id: item.id,
      name: item.title,
      detail: item.model,
      value: item.createdAt,
      status: item.severity,
    }));
  }
  if (screen.id.includes('team')) {
    return teamMembers.map((item) => ({
      id: item.id,
      name: item.name,
      detail: `${item.role} - ${item.team}`,
      value: item.lastActive,
      status: item.status,
    }));
  }
  if (screen.id.includes('report')) {
    return reports.map((item) => ({
      id: item.id,
      name: item.name,
      detail: `${item.cadence} - ${item.owner}`,
      value: item.updatedAt,
      status: item.status,
    }));
  }
  if (screen.id.includes('audit')) {
    return auditLogs.map((item) => ({
      id: item.id,
      name: item.action,
      detail: `${item.actor} - ${item.target}`,
      value: item.time,
      status: item.ip,
    }));
  }
  return models.map((item) => ({
    id: item.id,
    name: item.name,
    detail: `${item.task} - ${item.owner}`,
    value: `${item.accuracy.toFixed(1)}% accuracy`,
    status: item.status,
  }));
}

function getTableLabels(screen: ScreenInventoryItem): DemoTableLabels {
  if (screen.id === 'dataset-schema') {
    return {
      record: 'Field',
      context: 'Type and nullability',
      value: 'Profile',
      status: 'Classification',
    };
  }
  if (screen.id === 'dataset-preview') {
    return {
      record: 'Masked customer',
      context: 'Region and plan',
      value: 'Recent activity',
      status: 'Churn risk',
    };
  }
  if (screen.id === 'dataset-validation-issues') {
    return {
      record: 'Validation rule',
      context: 'Field and owner',
      value: 'Impact',
      status: 'Severity',
    };
  }
  if (screen.id === 'pipelines-list') {
    return {
      record: 'Pipeline',
      context: 'Owner and cadence',
      value: 'Latest run',
      status: 'Health',
    };
  }
  return { record: 'Record', context: 'Context', value: 'Value', status: 'Status' };
}

function RecordsTable({ screen, onAction }: PanelProps) {
  const [query, setQuery] = useState('');
  const [ascending, setAscending] = useState(true);
  const [selected, setSelected] = useState<string[]>([]);
  const rows = useMemo(() => buildRows(screen), [screen]);
  const labels = getTableLabels(screen);
  const visible = useMemo(
    () =>
      rows
        .filter((row) =>
          `${row.name} ${row.detail} ${row.status}`
            .toLowerCase()
            .includes(query.toLowerCase()),
        )
        .sort(
          (left, right) => (ascending ? 1 : -1) * left.name.localeCompare(right.name),
        ),
    [ascending, query, rows],
  );

  if (screen.id === 'models-registry') return <ModelTable />;

  return (
    <section
      className="table-card screen-records-table"
      aria-labelledby={`${screen.id}-table-title`}
    >
      <header className="table-card__header">
        <div>
          <span className="eyebrow">Demo records</span>
          <h2 id={`${screen.id}-table-title`}>{screen.name}</h2>
          <p>{screen.description}</p>
        </div>
        <button
          className="button button--secondary button--small"
          type="button"
          onClick={() => onAction(screen.actions.at(-1) ?? 'Export records')}
        >
          <Download size={15} />
          {screen.actions.at(-1) ?? 'Export'}
        </button>
      </header>
      <div className="table-toolbar">
        <label className="search-field">
          <Search size={15} aria-hidden="true" />
          <span className="sr-only">Search {screen.name}</span>
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder={`Search ${screen.name.toLowerCase()}...`}
          />
        </label>
        <span className="selection-count" aria-live="polite">
          {selected.length} selected
        </span>
      </div>
      <div className="table-scroll">
        <table>
          <thead>
            <tr>
              <th className="check-cell">
                <span className="sr-only">Select</span>
              </th>
              <th aria-sort={ascending ? 'ascending' : 'descending'}>
                <button
                  type="button"
                  onClick={() => setAscending((current) => !current)}
                  aria-label={`Sort ${labels.record} ${ascending ? 'descending' : 'ascending'}`}
                >
                  {labels.record}{' '}
                  <span aria-hidden="true">{ascending ? 'A–Z' : 'Z–A'}</span>{' '}
                  <ArrowDownUp size={13} aria-hidden="true" />
                </button>
              </th>
              <th>{labels.context}</th>
              <th>{labels.value}</th>
              <th>{labels.status}</th>
            </tr>
          </thead>
          <tbody>
            {visible.map((row) => (
              <tr key={row.id}>
                <td className="check-cell">
                  <input
                    type="checkbox"
                    aria-label={`Select ${row.name}`}
                    checked={selected.includes(row.id)}
                    onChange={() =>
                      setSelected((current) =>
                        current.includes(row.id)
                          ? current.filter((id) => id !== row.id)
                          : [...current, row.id],
                      )
                    }
                  />
                </td>
                <td>
                  <strong>{row.name}</strong>
                  <br />
                  <code>{row.id}</code>
                </td>
                <td>{row.detail}</td>
                <td>{row.value}</td>
                <td>
                  <span className="status-pill status-pill--info">
                    <span />
                    {row.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {visible.length === 0 && (
        <div className="empty-table">
          <Search size={24} />
          <strong>No matching demo records</strong>
          <span>Clear the current search to restore this screen.</span>
          <button className="text-button" type="button" onClick={() => setQuery('')}>
            Clear search
          </button>
        </div>
      )}
    </section>
  );
}

function DashboardPanel({ screen, onAction }: PanelProps) {
  const [insightVisible, setInsightVisible] = useState(true);
  return (
    <div className="screen-dashboard">
      {insightVisible && (
        <section className="insight-banner" aria-label={`${screen.name} insight`}>
          <span className="insight-banner__icon">
            <Sparkles size={18} aria-hidden="true" />
          </span>
          <div>
            <strong>Cortex demo insight</strong>
            <p>
              {screen.metrics[0]?.label ?? 'Primary signal'} is the strongest
              contributor in the selected period. Review the mock trend before changing
              any workflow setting.
            </p>
          </div>
          <button
            className="text-button"
            type="button"
            onClick={() => setInsightVisible(false)}
          >
            Dismiss
          </button>
        </section>
      )}
      <section className="screen-dashboard__grid">
        <PerformanceChart />
        <aside
          className="screen-insight-card"
          aria-labelledby={`${screen.id}-summary-title`}
        >
          <span className="eyebrow">Screen summary</span>
          <h2 id={`${screen.id}-summary-title`}>{screen.name} signals</h2>
          <p>{screen.description}</p>
          <ul className="screen-signal-list">
            {screen.metrics.map((metric) => (
              <li key={metric.label}>
                <span>
                  <CheckCircle2 size={15} aria-hidden="true" />
                  {metric.label}
                </span>
                <strong>{metric.value}</strong>
              </li>
            ))}
          </ul>
          <div className="screen-panel-actions">
            {screen.actions.map((action, index) => (
              <button
                className={
                  index === 0
                    ? 'button button--primary button--small'
                    : 'button button--secondary button--small'
                }
                type="button"
                key={action}
                onClick={() => onAction(action)}
              >
                {action}
              </button>
            ))}
          </div>
        </aside>
      </section>
      <details className="screen-data-summary">
        <summary>View accessible summary for {screen.name}</summary>
        <p>
          {screen.description} Current synthetic values are{' '}
          {screen.metrics
            .map((metric) => `${metric.label}: ${metric.value}`)
            .join('; ')}
          .
        </p>
      </details>
    </div>
  );
}

function buildCards(screen: ScreenInventoryItem): DemoCard[] {
  if (screen.id.includes('integration')) {
    return integrations.map((item) => ({
      id: item.id,
      title: item.name,
      detail: item.description,
      value: item.category,
      status: item.status,
    }));
  }
  if (screen.id.includes('report')) {
    return reports.map((item) => ({
      id: item.id,
      title: item.name,
      detail: `${item.owner} - ${item.cadence}`,
      value: item.updatedAt,
      status: item.status,
    }));
  }
  if (screen.id.includes('help')) {
    return [
      'Monitor a model',
      'Investigate drift',
      'Review a prediction',
      'Control usage',
      'Invite a teammate',
      'Build a report',
    ].map((title, index) => ({
      id: `guide-${index + 1}`,
      title,
      detail: `Step-by-step guidance for ${title.toLowerCase()} in the frontend demo.`,
      value: `${4 + index} min`,
      status: index < 2 ? 'Popular' : 'Guide',
    }));
  }
  return models.map((item) => ({
    id: item.id,
    title: item.name,
    detail: `${item.task} - ${item.owner}`,
    value: item.version,
    status: item.status,
  }));
}

function GridPanel({ screen, onAction }: PanelProps) {
  const [filter, setFilter] = useState('All');
  const cards = useMemo(() => buildCards(screen), [screen]);
  const statuses = ['All', ...new Set(cards.map((card) => card.status))];
  const visible =
    filter === 'All' ? cards : cards.filter((card) => card.status === filter);
  return (
    <section className="screen-grid-panel" aria-labelledby={`${screen.id}-grid-title`}>
      <header className="screen-panel-header">
        <div>
          <span className="eyebrow">Visual catalogue</span>
          <h2 id={`${screen.id}-grid-title`}>{screen.name}</h2>
          <p>{screen.description}</p>
        </div>
        <label className="select-field">
          <span className="sr-only">Filter cards</span>
          <select value={filter} onChange={(event) => setFilter(event.target.value)}>
            {statuses.map((status) => (
              <option key={status}>{status}</option>
            ))}
          </select>
        </label>
      </header>
      <div className="screen-card-grid">
        {visible.map((card) => (
          <article className="screen-data-card" key={card.id}>
            <div className="screen-data-card__icon">
              <Grid3X3 size={19} aria-hidden="true" />
            </div>
            <span className="status-pill status-pill--info">
              <span />
              {card.status}
            </span>
            <h3>{card.title}</h3>
            <p>{card.detail}</p>
            <footer>
              <span>{card.value}</span>
              <button
                className="card-link"
                type="button"
                onClick={() => onAction(`Open ${card.title}`)}
              >
                Open <ArrowRight size={14} />
              </button>
            </footer>
          </article>
        ))}
      </div>
      {visible.length === 0 && (
        <EmptyState screen={screen} onReset={() => setFilter('All')} />
      )}
    </section>
  );
}

function getDetailProfile(screen: ScreenInventoryItem) {
  if (screen.group === 'Datasets') {
    const dataset = datasets[0];
    return {
      status: dataset.status,
      facts: [
        { label: 'Dataset ID', value: dataset.id.toUpperCase() },
        { label: 'Owner', value: dataset.owner },
        { label: 'Data type', value: dataset.type },
        { label: 'Last refreshed', value: dataset.updatedAt },
      ],
    };
  }
  if (screen.group === 'Predictions') {
    const prediction = predictions[0];
    return {
      status: prediction.reviewed ? 'Reviewed' : 'Awaiting review',
      facts: [
        { label: 'Prediction ID', value: prediction.id },
        { label: 'Model', value: prediction.model },
        { label: 'Outcome', value: prediction.outcome },
        { label: 'Created at', value: prediction.createdAt },
      ],
    };
  }
  if (screen.group === 'Monitoring & incidents') {
    const alert = alerts[0];
    return {
      status: alert.status,
      facts: [
        { label: 'Alert ID', value: alert.id.toUpperCase() },
        { label: 'Affected model', value: alert.model },
        { label: 'Severity', value: alert.severity },
        { label: 'Opened', value: alert.createdAt },
      ],
    };
  }
  if (screen.group === 'Models') {
    const model = models[0];
    return {
      status: model.status,
      facts: [
        { label: 'Model ID', value: model.id.toUpperCase() },
        { label: 'Owner', value: model.owner },
        { label: 'Version', value: model.version },
        { label: 'Last updated', value: model.updatedAt.slice(0, 10) },
      ],
    };
  }
  return {
    status: 'Active demo',
    facts: [
      { label: 'Reference', value: screen.id.toUpperCase() },
      { label: 'Workflow', value: screen.group },
      { label: 'Content type', value: screen.contentType },
      { label: 'Route', value: screen.route },
    ],
  };
}

function DetailPanel({ screen, onAction }: PanelProps) {
  const isAuth = screen.group === 'Authentication & onboarding';
  if (isAuth) {
    return (
      <section
        className="auth-result-panel"
        aria-labelledby={`${screen.id}-result-title`}
      >
        <span className="auth-result-panel__icon">
          <ShieldCheck size={30} aria-hidden="true" />
        </span>
        <span className="eyebrow">Protected demo flow</span>
        <h2 id={`${screen.id}-result-title`}>{screen.name}</h2>
        <p>{screen.description}</p>
        <ul>
          {[
            'Identity step verified',
            'Workspace context preserved',
            'No real credentials transmitted',
          ].map((item) => (
            <li key={item}>
              <CheckCircle2 size={16} aria-hidden="true" />
              {item}
            </li>
          ))}
        </ul>
        <div className="screen-panel-actions">
          {screen.actions.map((action, index) => (
            <button
              className={
                index === 0 ? 'button button--primary' : 'button button--secondary'
              }
              type="button"
              key={action}
              onClick={() => onAction(action)}
            >
              {action}
            </button>
          ))}
        </div>
      </section>
    );
  }
  const profile = getDetailProfile(screen);
  return (
    <div className="screen-detail-grid">
      <section
        className="screen-detail-card"
        aria-labelledby={`${screen.id}-detail-title`}
      >
        <header>
          <span className="screen-detail-card__icon">
            <PanelTop size={20} aria-hidden="true" />
          </span>
          <div>
            <span className="eyebrow">Operational record</span>
            <h2 id={`${screen.id}-detail-title`}>{screen.name}</h2>
          </div>
          <span className="status-pill status-pill--success">
            <span />
            {profile.status}
          </span>
        </header>
        <p>{screen.description}</p>
        <dl className="screen-definition-list">
          {profile.facts.map((fact) => (
            <div key={fact.label}>
              <dt>{fact.label}</dt>
              <dd>{fact.value}</dd>
            </div>
          ))}
          {screen.metrics.map((metric) => (
            <div key={metric.label}>
              <dt>{metric.label}</dt>
              <dd>{metric.value}</dd>
            </div>
          ))}
        </dl>
        <div className="screen-panel-actions">
          {screen.actions.map((action, index) => (
            <button
              className={
                index === 0 ? 'button button--primary' : 'button button--secondary'
              }
              type="button"
              key={action}
              onClick={() => onAction(action)}
            >
              {action}
            </button>
          ))}
        </div>
      </section>
      <aside
        className="screen-activity-card"
        aria-labelledby={`${screen.id}-activity-title`}
      >
        <span className="eyebrow">Recent activity</span>
        <h2 id={`${screen.id}-activity-title`}>Traceable changes</h2>
        <ol>
          {auditLogs.slice(0, 4).map((event) => (
            <li key={event.id}>
              <span className="activity-avatar">
                {event.actor === 'System'
                  ? 'C'
                  : event.actor
                      .split(' ')
                      .map((part) => part[0])
                      .join('')}
              </span>
              <div>
                <strong>{event.action}</strong>
                <p>
                  {event.actor} - {event.target}
                </p>
                <small>{event.time}</small>
              </div>
            </li>
          ))}
        </ol>
      </aside>
    </div>
  );
}

function TimelinePanel({ screen, onAction }: PanelProps) {
  const events = [
    {
      time: '09:42',
      title: `${screen.name} initiated`,
      detail: screen.stateTrigger,
      tone: 'info',
    },
    {
      time: '09:47',
      title: 'Automated checks completed',
      detail: 'Synthetic validation and policy checks passed.',
      tone: 'success',
    },
    {
      time: '10:06',
      title: 'Reviewer context added',
      detail: 'Priya Rao linked the current model and dataset snapshot.',
      tone: 'info',
    },
    {
      time: '10:18',
      title: 'Current state reached',
      detail: screen.description,
      tone: 'warning',
    },
  ];
  return (
    <section
      className="screen-timeline"
      aria-labelledby={`${screen.id}-timeline-title`}
    >
      <header className="screen-panel-header">
        <div>
          <span className="eyebrow">Chronological record</span>
          <h2 id={`${screen.id}-timeline-title`}>{screen.name}</h2>
          <p>{screen.description}</p>
        </div>
        <button
          className="button button--primary button--small"
          type="button"
          onClick={() => onAction(screen.actions[0])}
        >
          <Plus size={15} />
          {screen.actions[0]}
        </button>
      </header>
      <ol>
        {events.map((event, index) => (
          <li key={event.time}>
            <time>{event.time}</time>
            <span
              className={`screen-timeline__marker screen-timeline__marker--${event.tone}`}
            >
              {index === events.length - 1 ? <Clock3 size={14} /> : <Check size={14} />}
            </span>
            <div>
              <strong>{event.title}</strong>
              <p>{event.detail}</p>
              {index === events.length - 1 && (
                <span className="status-pill status-pill--warning">
                  <span />
                  Current
                </span>
              )}
            </div>
          </li>
        ))}
      </ol>
      <footer className="screen-panel-actions">
        {screen.actions.slice(1).map((action) => (
          <button
            className="button button--secondary"
            type="button"
            key={action}
            onClick={() => onAction(action)}
          >
            {action}
          </button>
        ))}
      </footer>
    </section>
  );
}

function ComparisonPanel({ screen, onAction }: PanelProps) {
  const [baseline, setBaseline] = useState(models[0].id);
  return (
    <section
      className="screen-comparison"
      aria-labelledby={`${screen.id}-comparison-title`}
    >
      <header className="screen-panel-header">
        <div>
          <span className="eyebrow">Side-by-side evaluation</span>
          <h2 id={`${screen.id}-comparison-title`}>{screen.name}</h2>
          <p>{screen.description}</p>
        </div>
        <label className="select-field">
          <span>Baseline</span>
          <select
            value={baseline}
            onChange={(event) => setBaseline(event.target.value)}
          >
            {models.slice(0, 3).map((model) => (
              <option key={model.id} value={model.id}>
                {model.name}
              </option>
            ))}
          </select>
        </label>
      </header>
      <div className="screen-comparison__grid">
        {models.slice(0, 3).map((model) => (
          <article
            className={model.id === baseline ? 'is-baseline' : ''}
            key={model.id}
          >
            <header>
              <span className="model-avatar">
                {model.name
                  .split(' ')
                  .map((part) => part[0])
                  .join('')
                  .slice(0, 2)}
              </span>
              <div>
                <h3>{model.name}</h3>
                <p>
                  {model.version} - {model.task}
                </p>
              </div>
              {model.id === baseline && (
                <span className="badge badge--indigo">Baseline</span>
              )}
            </header>
            <dl>
              <div>
                <dt>Accuracy</dt>
                <dd>{model.accuracy.toFixed(1)}%</dd>
              </div>
              <div>
                <dt>P95 latency</dt>
                <dd>{model.latency} ms</dd>
              </div>
              <div>
                <dt>Requests</dt>
                <dd>{model.requests.toLocaleString()}</dd>
              </div>
              <div>
                <dt>Est. cost</dt>
                <dd>${model.cost.toLocaleString()}</dd>
              </div>
            </dl>
            <button
              className="button button--secondary button--small"
              type="button"
              onClick={() => onAction(`Inspect ${model.name}`)}
            >
              Inspect candidate
            </button>
          </article>
        ))}
      </div>
      <div className="screen-panel-actions">
        {screen.actions.map((action, index) => (
          <button
            className={
              index === 0 ? 'button button--primary' : 'button button--secondary'
            }
            type="button"
            key={action}
            onClick={() => onAction(action)}
          >
            {action}
          </button>
        ))}
      </div>
    </section>
  );
}

function BuilderPanel({ screen, onAction }: PanelProps) {
  const [blocks, setBlocks] = useState(['Executive KPI row', 'Performance trend']);
  const palette = ['Metric card', 'Trend chart', 'Data table', 'Narrative note'];
  return (
    <section className="screen-builder" aria-labelledby={`${screen.id}-builder-title`}>
      <aside className="screen-builder__palette">
        <span className="eyebrow">Component palette</span>
        <h2>Available blocks</h2>
        <p>Add reusable, accessible content blocks to this {screen.contentType}.</p>
        {palette.map((item) => (
          <button
            type="button"
            key={item}
            onClick={() =>
              setBlocks((current) => [...current, `${item} ${current.length + 1}`])
            }
          >
            <Blocks size={16} />
            <span>{item}</span>
            <Plus size={14} />
          </button>
        ))}
      </aside>
      <div className="screen-builder__canvas">
        <header>
          <div>
            <span className="eyebrow">Editable canvas</span>
            <h2 id={`${screen.id}-builder-title`}>{screen.name}</h2>
            <p>{screen.description}</p>
          </div>
          <span className="status-pill status-pill--success">
            <span />
            Autosaved
          </span>
        </header>
        <div className="screen-builder__blocks">
          {blocks.map((block, index) => (
            <article key={`${block}-${index}`}>
              <span className="screen-builder__drag" aria-hidden="true">
                ::
              </span>
              <span className="screen-builder__block-icon">
                {index % 2 === 0 ? <BarChart3 size={18} /> : <Layers3 size={18} />}
              </span>
              <div>
                <strong>{block}</strong>
                <small>
                  {index % 2 === 0
                    ? 'Portfolio metric - Last 30 days'
                    : 'Synthetic model performance series'}
                </small>
              </div>
              <button
                className="icon-button icon-button--small"
                type="button"
                aria-label={`Remove ${block}`}
                onClick={() =>
                  setBlocks((current) =>
                    current.filter((_, itemIndex) => itemIndex !== index),
                  )
                }
              >
                x
              </button>
            </article>
          ))}
        </div>
        {blocks.length === 0 && (
          <EmptyState
            screen={screen}
            onReset={() => setBlocks(['Executive KPI row'])}
          />
        )}
        <footer className="screen-panel-actions">
          {screen.actions.map((action, index) => (
            <button
              className={
                index === screen.actions.length - 1
                  ? 'button button--primary'
                  : 'button button--secondary'
              }
              type="button"
              key={action}
              onClick={() => onAction(action)}
            >
              {action}
            </button>
          ))}
        </footer>
      </div>
    </section>
  );
}

function ProgressPanel({ screen, onAction }: PanelProps) {
  const [progress, setProgress] = useState(68);
  const [paused, setPaused] = useState(false);
  const stages = [
    'Queued',
    'Validating inputs',
    'Processing records',
    'Quality checks',
    'Finalising output',
  ];
  return (
    <section
      className="screen-progress-card"
      aria-labelledby={`${screen.id}-progress-title`}
    >
      <header>
        <span className="screen-progress-card__icon">
          <LoaderCircle size={24} aria-hidden="true" />
        </span>
        <div>
          <span className="eyebrow">Live demo job</span>
          <h2 id={`${screen.id}-progress-title`}>{screen.name}</h2>
          <p>{screen.description}</p>
        </div>
        <span
          className={`status-pill ${paused ? 'status-pill--warning' : 'status-pill--info'}`}
        >
          <span />
          {paused ? 'Paused' : 'Processing'}
        </span>
      </header>
      <div className="screen-progress-card__meter">
        <div>
          <strong>{progress}%</strong>
          <span>
            {progress < 100 ? 'Estimated 1m 08s remaining' : 'Demo job complete'}
          </span>
        </div>
        <progress value={progress} max={100}>
          {progress}%
        </progress>
      </div>
      <ol className="screen-progress-stages">
        {stages.map((stage, index) => {
          const threshold = (index + 1) * 20;
          const complete = progress >= threshold;
          const active = progress < threshold && progress >= threshold - 20;
          return (
            <li
              key={stage}
              className={complete ? 'is-complete' : active ? 'is-active' : ''}
            >
              <span>{complete ? <Check size={14} /> : index + 1}</span>
              <div>
                <strong>{stage}</strong>
                <small>
                  {complete ? 'Complete' : active ? 'In progress' : 'Waiting'}
                </small>
              </div>
            </li>
          );
        })}
      </ol>
      <div className="screen-panel-actions">
        <button
          className="button button--secondary"
          type="button"
          disabled={progress >= 100}
          onClick={() => setPaused((current) => !current)}
        >
          {paused ? <Play size={16} /> : <Pause size={16} />}
          {paused ? 'Resume' : 'Pause'}
        </button>
        <button
          className="button button--secondary"
          type="button"
          disabled={paused || progress >= 100}
          onClick={() => setProgress((current) => Math.min(100, current + 16))}
        >
          Advance demo
        </button>
        <button
          className="button button--primary"
          type="button"
          onClick={() => onAction(screen.actions[0])}
        >
          {screen.actions[0]}
        </button>
      </div>
    </section>
  );
}

function ReportPanel({ screen, onAction }: PanelProps) {
  const [section, setSection] = useState('Executive summary');
  return (
    <section
      className="screen-report-workspace"
      aria-labelledby={`${screen.id}-report-title`}
    >
      <aside className="screen-report-outline">
        <span className="eyebrow">Report outline</span>
        <h2>Sections</h2>
        {[
          'Executive summary',
          'Portfolio metrics',
          'Risk and fairness',
          'Cost and usage',
          'Recommendations',
        ].map((item, index) => (
          <button
            type="button"
            className={section === item ? 'is-active' : ''}
            aria-pressed={section === item}
            onClick={() => setSection(item)}
            key={item}
          >
            <span>{index + 1}</span>
            {item}
          </button>
        ))}
      </aside>
      <article className="screen-report-page">
        <header>
          <div>
            <span className="eyebrow">Cortex Dashboard - Demo data</span>
            <h2 id={`${screen.id}-report-title`}>{screen.name}</h2>
            <p>{screen.description}</p>
          </div>
          <span className="screen-report-page__mark">CX</span>
        </header>
        <section>
          <span className="eyebrow">Selected section</span>
          <h3>{section}</h3>
          <p>
            This preview combines the screen-specific synthetic metrics below into a
            review-ready enterprise narrative. Values are illustrative and are not
            generated by a production AI service.
          </p>
          <div className="screen-report-metrics">
            {screen.metrics.map((metric) => (
              <div key={metric.label}>
                <span>{metric.label}</span>
                <strong>{metric.value}</strong>
                <small>{metric.context ?? 'Current demo period'}</small>
              </div>
            ))}
          </div>
        </section>
        <section>
          <h3>Operational interpretation</h3>
          <p>
            {screen.metrics[0]?.label ?? 'The primary metric'} remains within the
            expected demonstration range. Review owners should validate any material
            change against the selected dataset and evaluation window.
          </p>
        </section>
        <footer>
          <span>Northstar AI - Frontend demonstration</span>
          <span>Page 1 of 1</span>
        </footer>
      </article>
      <div className="screen-report-actions">
        {screen.actions.map((action, index) => (
          <button
            className={
              index === 0 ? 'button button--primary' : 'button button--secondary'
            }
            type="button"
            key={action}
            onClick={() => onAction(action)}
          >
            {action === 'Export PDF' && <FileText size={16} />}
            {action}
          </button>
        ))}
      </div>
    </section>
  );
}

function SettingsPanel({ screen, onAction }: PanelProps) {
  const [alertsEnabled, setAlertsEnabled] = useState(true);
  const [reviewEnabled, setReviewEnabled] = useState(screen.id.includes('security'));
  const [scope, setScope] = useState('Northstar AI workspace');
  return (
    <section
      className="screen-settings"
      aria-labelledby={`${screen.id}-settings-title`}
    >
      <header className="screen-panel-header">
        <div>
          <span className="eyebrow">Workspace configuration</span>
          <h2 id={`${screen.id}-settings-title`}>{screen.name}</h2>
          <p>{screen.description}</p>
        </div>
        <span className="status-pill status-pill--success">
          <span />
          Changes autosaved locally
        </span>
      </header>
      <div className="screen-settings__grid">
        <section className="screen-settings-card">
          <header>
            <span className="screen-settings-card__icon">
              <Settings2 size={18} />
            </span>
            <div>
              <h3>Scope and defaults</h3>
              <p>Choose where this demonstration preference applies.</p>
            </div>
          </header>
          <label className="field">
            <span>Configuration scope</span>
            <select value={scope} onChange={(event) => setScope(event.target.value)}>
              <option>Northstar AI workspace</option>
              <option>My profile only</option>
              <option>All demo workspaces</option>
            </select>
          </label>
          <label className="field">
            <span>Review cadence</span>
            <select defaultValue="Every 90 days">
              <option>Every 30 days</option>
              <option>Every 90 days</option>
              <option>Annually</option>
            </select>
          </label>
        </section>
        <section className="screen-settings-card">
          <header>
            <span className="screen-settings-card__icon">
              <ShieldCheck size={18} />
            </span>
            <div>
              <h3>Controls</h3>
              <p>These switches update local prototype state.</p>
            </div>
          </header>
          <label className="screen-toggle-row">
            <span>
              <strong>Operational notifications</strong>
              <small>Notify workspace owners when values cross a demo threshold.</small>
            </span>
            <input
              type="checkbox"
              role="switch"
              checked={alertsEnabled}
              onChange={(event) => setAlertsEnabled(event.target.checked)}
            />
          </label>
          <label className="screen-toggle-row">
            <span>
              <strong>Require reviewer approval</strong>
              <small>Add a review gate before applying sensitive changes.</small>
            </span>
            <input
              type="checkbox"
              role="switch"
              checked={reviewEnabled}
              onChange={(event) => setReviewEnabled(event.target.checked)}
            />
          </label>
        </section>
      </div>
      <div className="screen-settings__summary">
        <CheckCircle2 size={18} aria-hidden="true" />
        <p>
          <strong>Current preview:</strong> {scope}; notifications{' '}
          {alertsEnabled ? 'enabled' : 'disabled'}; reviewer approval{' '}
          {reviewEnabled ? 'required' : 'optional'}.
        </p>
      </div>
      <footer className="screen-panel-actions">
        {screen.actions.map((action, index) => (
          <button
            className={
              index === 0 ? 'button button--primary' : 'button button--secondary'
            }
            type="button"
            key={action}
            onClick={() => onAction(action)}
          >
            {action}
          </button>
        ))}
      </footer>
    </section>
  );
}

function modalStartsValid(screenId: string) {
  return !['team-invite-member-modal', 'model-archive-confirmation'].includes(screenId);
}

function ModalFields({
  screen,
  onValidityChange,
}: {
  screen: ScreenInventoryItem;
  onValidityChange: (valid: boolean) => void;
}) {
  const [email, setEmail] = useState('');
  const [archiveReason, setArchiveReason] = useState('');
  const [archiveConfirmation, setArchiveConfirmation] = useState('');
  const [shortcutQuery, setShortcutQuery] = useState('');
  const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  const shortcuts = [
    { keys: 'Ctrl K', action: 'Open command palette' },
    { keys: '/', action: 'Search Cortex' },
    { keys: 'G then M', action: 'Open Models' },
    { keys: 'Esc', action: 'Close the active overlay' },
  ].filter((shortcut) =>
    `${shortcut.keys} ${shortcut.action}`
      .toLowerCase()
      .includes(shortcutQuery.toLowerCase()),
  );

  useEffect(() => {
    if (screen.id === 'team-invite-member-modal') {
      onValidityChange(emailValid);
      return;
    }
    if (screen.id === 'model-archive-confirmation') {
      onValidityChange(
        Boolean(archiveReason) && archiveConfirmation.trim() === 'ARCHIVE',
      );
      return;
    }
    onValidityChange(true);
  }, [archiveConfirmation, archiveReason, emailValid, onValidityChange, screen.id]);

  if (screen.id === 'team-invite-member-modal') {
    return (
      <div className="screen-form-card">
        <label className="field">
          <span>Work email</span>
          <input
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="teammate@company.com"
            required
            aria-invalid={email.length > 0 && !emailValid}
            aria-describedby="invite-email-help"
          />
          <small id="invite-email-help">
            {email.length > 0 && !emailValid
              ? 'Enter a complete work email address.'
              : 'The invitation is simulated and no email will be sent.'}
          </small>
        </label>
        <label className="field">
          <span>Role</span>
          <select defaultValue="Analyst">
            <option>Administrator</option>
            <option>ML Engineer</option>
            <option>Analyst</option>
            <option>Viewer</option>
          </select>
        </label>
        <label className="field">
          <span>Team</span>
          <select defaultValue="AI Operations">
            <option>AI Operations</option>
            <option>Retention AI</option>
            <option>Trust Platform</option>
          </select>
        </label>
        <label className="field">
          <span>Invitation expiry</span>
          <select defaultValue="7 days">
            <option>24 hours</option>
            <option>7 days</option>
            <option>30 days</option>
          </select>
        </label>
        <label className="field">
          <span>Personal message (optional)</span>
          <textarea rows={2} maxLength={240} />
        </label>
      </div>
    );
  }

  if (screen.id === 'model-archive-confirmation') {
    return (
      <div className="screen-form-card">
        <label className="field">
          <span>Archive reason</span>
          <select
            value={archiveReason}
            onChange={(event) => setArchiveReason(event.target.value)}
            required
          >
            <option value="">Choose a reason</option>
            <option>Superseded by a newer model</option>
            <option>No longer used</option>
            <option>Governance decision</option>
          </select>
        </label>
        <label className="field">
          <span>
            Type <strong>ARCHIVE</strong> to confirm
          </span>
          <input
            value={archiveConfirmation}
            onChange={(event) => setArchiveConfirmation(event.target.value)}
            autoComplete="off"
            aria-invalid={
              archiveConfirmation.length > 0 && archiveConfirmation.trim() !== 'ARCHIVE'
            }
          />
        </label>
        <p className="field-hint">
          Two active endpoints and three dependent pipelines will lose this version.
        </p>
      </div>
    );
  }

  if (screen.id === 'predictions-export') {
    return (
      <div className="screen-form-card">
        <label className="field">
          <span>Export format</span>
          <select defaultValue="CSV">
            <option>CSV</option>
            <option>JSON Lines</option>
            <option>Parquet</option>
          </select>
        </label>
        <label className="field">
          <span>Date range</span>
          <select defaultValue="Current filtered range">
            <option>Current filtered range</option>
            <option>Last 7 days</option>
            <option>Last 30 days</option>
          </select>
        </label>
        <label className="screen-checkbox-row">
          <input type="checkbox" defaultChecked />
          <span>Mask customer identifiers</span>
        </label>
        <label className="screen-checkbox-row">
          <input type="checkbox" defaultChecked />
          <span>Include review status and confidence</span>
        </label>
      </div>
    );
  }

  return (
    <div className="screen-form-card">
      <label className="field">
        <span>Search shortcuts</span>
        <input
          type="search"
          value={shortcutQuery}
          onChange={(event) => setShortcutQuery(event.target.value)}
          placeholder="Search navigation or actions"
        />
      </label>
      <div className="screen-shortcut-list" aria-live="polite">
        {shortcuts.map((shortcut) => (
          <span key={shortcut.keys}>
            <kbd>{shortcut.keys}</kbd>
            {shortcut.action}
          </span>
        ))}
        {shortcuts.length === 0 && <p>No shortcuts match this search.</p>}
      </div>
    </div>
  );
}

function ModalStatePanel({ screen, onAction }: PanelProps) {
  return (
    <section
      className="screen-modal-state"
      aria-labelledby={`${screen.id}-modal-state-title`}
    >
      <span className="screen-modal-state__icon">
        <PanelTop size={26} aria-hidden="true" />
      </span>
      <span className="eyebrow">Interactive overlay state</span>
      <h2 id={`${screen.id}-modal-state-title`}>{screen.name}</h2>
      <p>{screen.description}</p>
      <div className="screen-modal-state__preview">
        <span>Trigger</span>
        <strong>{screen.stateTrigger}</strong>
        <small>
          Escape, the close button, and the backdrop dismiss the accessible dialog.
        </small>
      </div>
      <button
        className="button button--primary"
        type="button"
        onClick={() => onAction(screen.actions[0])}
      >
        Open {screen.name.toLowerCase()}
      </button>
    </section>
  );
}

function GalleryPanel({ screen, onAction }: PanelProps) {
  const patterns = screen.id.includes('loading')
    ? [
        'Card skeleton',
        'Table skeleton',
        'Chart placeholder',
        'Inline spinner',
        'Staged progress',
        'Optimistic update',
      ]
    : screen.id.includes('empty-error')
      ? [
          'First-use empty',
          'No search results',
          'Permission denied',
          'Offline',
          'Service failure',
          'Partial data',
        ]
      : ['Buttons', 'Form controls', 'Data cards', 'Tables', 'Charts', 'Overlays'];
  const [active, setActive] = useState(patterns[0]);
  const activeIndex = patterns.indexOf(active);
  const handleTabKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    const nextIndex =
      event.key === 'ArrowRight'
        ? (activeIndex + 1) % patterns.length
        : event.key === 'ArrowLeft'
          ? (activeIndex - 1 + patterns.length) % patterns.length
          : event.key === 'Home'
            ? 0
            : event.key === 'End'
              ? patterns.length - 1
              : null;
    if (nextIndex === null) return;

    event.preventDefault();
    setActive(patterns[nextIndex]);
    const tabs =
      event.currentTarget.parentElement?.querySelectorAll<HTMLButtonElement>(
        '[role="tab"]',
      );
    tabs?.[nextIndex]?.focus();
  };
  return (
    <section className="screen-gallery" aria-labelledby={`${screen.id}-gallery-title`}>
      <header className="screen-panel-header">
        <div>
          <span className="eyebrow">Interactive reference</span>
          <h2 id={`${screen.id}-gallery-title`}>{screen.name}</h2>
          <p>{screen.description}</p>
        </div>
        <span className="badge badge--indigo">{patterns.length} patterns</span>
      </header>
      <div
        className="screen-gallery__tabs"
        role="tablist"
        aria-label={`${screen.name} patterns`}
      >
        {patterns.map((pattern, index) => (
          <button
            role="tab"
            type="button"
            id={`${screen.id}-tab-${index}`}
            aria-controls={`${screen.id}-panel`}
            aria-selected={active === pattern}
            tabIndex={active === pattern ? 0 : -1}
            key={pattern}
            onClick={() => setActive(pattern)}
            onKeyDown={handleTabKeyDown}
          >
            {pattern}
          </button>
        ))}
      </div>
      <div
        className="screen-gallery__stage"
        role="tabpanel"
        id={`${screen.id}-panel`}
        aria-labelledby={`${screen.id}-tab-${activeIndex}`}
        tabIndex={0}
      >
        <div className="screen-gallery__sample">
          {screen.id.includes('loading') ? (
            <div className="skeleton-demo" aria-label={`${active} loading preview`}>
              <span />
              <span />
              <span />
              <span />
            </div>
          ) : screen.id.includes('empty-error') ? (
            <div className="empty-compact">
              <CircleDashed size={28} />
              <strong>{active}</strong>
              <span>
                An actionable {active.toLowerCase()} pattern with clear recovery
                guidance.
              </span>
              <button
                className="button button--secondary button--small"
                type="button"
                onClick={() => onAction(`Retry ${active}`)}
              >
                Try recovery
              </button>
            </div>
          ) : (
            <>
              <span className="screen-gallery__sample-icon">
                <Blocks size={28} />
              </span>
              <h3>{active}</h3>
              <p>
                Tokens, states, focus behaviour, and usage guidance for Cortex{' '}
                {active.toLowerCase()}.
              </p>
              <div className="screen-panel-actions">
                <button
                  className="button button--primary"
                  type="button"
                  onClick={() => onAction(`Run ${active} primary action`)}
                >
                  Primary action
                </button>
                <button
                  className="button button--secondary"
                  type="button"
                  onClick={() => onAction(`Run ${active} secondary action`)}
                >
                  Secondary action
                </button>
              </div>
            </>
          )}
        </div>
        <aside>
          <span className="eyebrow">Usage guidance</span>
          <h3>{active}</h3>
          <ul>
            <li>
              <Check size={14} />
              Keyboard operable
            </li>
            <li>
              <Check size={14} />
              Visible focus state
            </li>
            <li>
              <Check size={14} />
              Light and dark themes
            </li>
            <li>
              <Check size={14} />
              Reduced-motion aware
            </li>
          </ul>
        </aside>
      </div>
      <footer className="screen-panel-actions">
        {screen.actions.map((action) => (
          <button
            className="button button--secondary"
            type="button"
            key={action}
            onClick={() => onAction(action)}
          >
            {action}
          </button>
        ))}
      </footer>
    </section>
  );
}

function LoadingState({ screen }: { screen: ScreenInventoryItem }) {
  return (
    <section
      className="screen-simulated-state screen-simulated-state--loading"
      aria-live="polite"
      aria-busy="true"
    >
      <LoaderCircle className="screen-state-spinner" size={26} aria-hidden="true" />
      <div>
        <span className="eyebrow">Loading simulator</span>
        <h2>Loading {screen.name.toLowerCase()}</h2>
        <p>Skeletons reserve the final layout while synthetic records are prepared.</p>
      </div>
      <div className="skeleton-demo" aria-hidden="true">
        <span />
        <span />
        <span />
        <span />
      </div>
    </section>
  );
}

function EmptyState({
  screen,
  onReset,
}: {
  screen: ScreenInventoryItem;
  onReset: () => void;
}) {
  return (
    <section className="screen-simulated-state screen-simulated-state--empty">
      <span className="screen-simulated-state__icon">
        <CircleDashed size={30} aria-hidden="true" />
      </span>
      <span className="eyebrow">Empty-state simulator</span>
      <h2>No {screen.name.toLowerCase()} data yet</h2>
      <p>
        The workspace is healthy, but no demo records match this view. Create the first
        item or restore the sample dataset.
      </p>
      <button className="button button--primary" type="button" onClick={onReset}>
        <RefreshCw size={16} />
        Restore demo data
      </button>
    </section>
  );
}

function ErrorState({
  screen,
  onReset,
  onAction,
}: {
  screen: ScreenInventoryItem;
  onReset: () => void;
  onAction: ScreenActionHandler;
}) {
  const reference = `CTX-${String(screen.ordinal).padStart(3, '0')}-DEMO`;
  return (
    <section
      className="screen-simulated-state screen-simulated-state--error"
      role="alert"
    >
      <span className="screen-simulated-state__icon">
        <AlertTriangle size={30} aria-hidden="true" />
      </span>
      <span className="eyebrow">Recoverable demo error</span>
      <h2>We could not load {screen.name.toLowerCase()}</h2>
      <p>
        Your filters and local changes are preserved. Retry the synthetic request or
        copy the reference for troubleshooting.
      </p>
      <div className="screen-error-reference">
        <span>Reference</span>
        <code>{reference}</code>
        <button
          className="icon-button icon-button--small"
          type="button"
          aria-label="Copy error reference"
          onClick={() => {
            if (navigator.clipboard) {
              void navigator.clipboard.writeText(reference).catch(() => undefined);
            }
            onAction('Error reference copied');
          }}
        >
          <Copy size={14} />
        </button>
      </div>
      <div className="screen-panel-actions">
        <button className="button button--primary" type="button" onClick={onReset}>
          <RefreshCw size={16} />
          Try again
        </button>
        <button className="button button--secondary" type="button" onClick={onReset}>
          Return to ready state
        </button>
      </div>
    </section>
  );
}

function StateSimulator({
  value,
  onChange,
}: {
  value: ViewState;
  onChange: (state: ViewState) => void;
}) {
  const choices: { value: ViewState; label: string; icon: typeof CheckCircle2 }[] = [
    { value: 'ready', label: 'Ready', icon: CheckCircle2 },
    { value: 'loading', label: 'Loading', icon: LoaderCircle },
    { value: 'empty', label: 'Empty', icon: CircleDashed },
    { value: 'error', label: 'Error', icon: AlertTriangle },
  ];
  return (
    <section className="screen-state-simulator" aria-label="Screen state simulator">
      <div>
        <span className="eyebrow">State simulator</span>
        <strong>Preview resilient UI states</strong>
      </div>
      <div className="segmented" role="group" aria-label="Preview screen state">
        {choices.map((choice) => {
          const Icon = choice.icon;
          return (
            <button
              type="button"
              key={choice.value}
              aria-pressed={value === choice.value}
              onClick={() => onChange(choice.value)}
            >
              <Icon size={14} aria-hidden="true" />
              {choice.label}
            </button>
          );
        })}
      </div>
    </section>
  );
}

function ReadyPanel({ screen, onAction }: PanelProps) {
  switch (screen.contentType) {
    case 'form':
      return <FormPanel key={screen.id} screen={screen} onAction={onAction} />;
    case 'wizard':
      return <WizardPanel key={screen.id} screen={screen} onAction={onAction} />;
    case 'dashboard':
    case 'analytics':
      return <DashboardPanel screen={screen} onAction={onAction} />;
    case 'builder':
      return <BuilderPanel key={screen.id} screen={screen} onAction={onAction} />;
    case 'table':
      return <RecordsTable screen={screen} onAction={onAction} />;
    case 'grid':
      return <GridPanel screen={screen} onAction={onAction} />;
    case 'detail':
      return <DetailPanel screen={screen} onAction={onAction} />;
    case 'timeline':
      return <TimelinePanel screen={screen} onAction={onAction} />;
    case 'comparison':
      return <ComparisonPanel screen={screen} onAction={onAction} />;
    case 'progress':
      return <ProgressPanel key={screen.id} screen={screen} onAction={onAction} />;
    case 'report':
      return <ReportPanel screen={screen} onAction={onAction} />;
    case 'settings':
      return <SettingsPanel key={screen.id} screen={screen} onAction={onAction} />;
    case 'modal':
      return <ModalStatePanel screen={screen} onAction={onAction} />;
    case 'gallery':
      return <GalleryPanel key={screen.id} screen={screen} onAction={onAction} />;
    case 'error':
      return (
        <ErrorState
          screen={screen}
          onReset={() => onAction('Retry request')}
          onAction={onAction}
        />
      );
  }
}

function AuthLayout({
  screen,
  children,
}: {
  screen: ScreenInventoryItem;
  children: ReactNode;
}) {
  return (
    <main className="auth-layout" id="main-content">
      <a className="skip-link" href="#auth-workspace">
        Skip to authentication content
      </a>
      <header className="auth-layout__topbar">
        <Brand />
        <DemoBadge />
      </header>
      <div className="auth-layout__frame">
        <aside className="auth-layout__story" aria-label="Cortex demo context">
          <span className="auth-layout__story-mark">
            <Sparkles size={24} aria-hidden="true" />
          </span>
          <span className="eyebrow">Enterprise AI operations, clearly understood</span>
          <h1>{screen.name}</h1>
          <p>{screen.description}</p>
          <ul>
            <li>
              <ShieldCheck size={17} aria-hidden="true" />
              <span>
                <strong>Safe demonstration</strong>No real credentials, customer
                records, or production AI services.
              </span>
            </li>
            <li>
              <Gauge size={17} aria-hidden="true" />
              <span>
                <strong>Operational context</strong>Explore monitoring, governance,
                cost, and analytics workflows.
              </span>
            </li>
            <li>
              <CheckCircle2 size={17} aria-hidden="true" />
              <span>
                <strong>Accessible by design</strong>Keyboard-friendly controls with
                visible validation and status.
              </span>
            </li>
          </ul>
        </aside>
        <section
          className="auth-layout__workspace"
          id="auth-workspace"
          aria-label={`${screen.name} workspace`}
        >
          {children}
        </section>
      </div>
      <footer className="auth-layout__footer">
        <span>Cortex Dashboard - Frontend UI/UX demonstration</span>
        <span>Mock data only - No production AI backend</span>
      </footer>
    </main>
  );
}

export default function ScreenPage({ screen }: ScreenPageProps) {
  const [viewState, setViewState] = useState<ViewState>('ready');
  const [favourite, setFavourite] = useState(false);
  const [modalOpen, setModalOpen] = useState(screen.contentType === 'modal');
  const [pendingAction, setPendingAction] = useState(screen.actions[0]);
  const [modalFormValid, setModalFormValid] = useState(() =>
    modalStartsValid(screen.id),
  );
  const { toast } = useToast();

  useEffect(() => {
    setViewState('ready');
    setFavourite(false);
    setPendingAction(screen.actions[0]);
    setModalOpen(screen.contentType === 'modal');
    setModalFormValid(modalStartsValid(screen.id));
  }, [screen.actions, screen.contentType, screen.id]);

  const act: ScreenActionHandler = (action) => {
    const normalised = action.toLowerCase();
    if (screen.contentType === 'modal' && /^(cancel|close)/i.test(action)) {
      setModalOpen(false);
      toast('Dialog closed', `${screen.name} was dismissed without changes.`, 'info');
      return;
    }
    if (normalised.startsWith('copy') && navigator.clipboard) {
      void navigator.clipboard.writeText(screen.route).catch(() => undefined);
      toast(
        'Copied from demo',
        `${screen.name} reference copied to the clipboard.`,
        'success',
      );
      return;
    }
    if (
      screen.contentType === 'modal' ||
      /archive|export|invite|create|delete|revoke|rollback|generate|promote|grant|save|submit|start|cancel/i.test(
        action,
      )
    ) {
      setPendingAction(action);
      setModalFormValid(modalStartsValid(screen.id));
      setModalOpen(true);
      return;
    }
    toast(
      `${action} complete`,
      `${screen.name} was updated in local demo state.`,
      'success',
    );
  };

  const confirmAction = () => {
    if (!modalFormValid) return;
    const destructive = /archive|delete|revoke|rollback|cancel/i.test(pendingAction);
    setModalOpen(false);
    toast(
      `${pendingAction} ${destructive ? 'confirmed' : 'complete'}`,
      `${screen.name} changed only in this frontend demonstration.`,
      destructive ? 'warning' : 'success',
    );
  };

  const toggleFavourite = () => {
    const next = !favourite;
    setFavourite(next);
    toast(
      next ? 'Added to favourites' : 'Removed from favourites',
      `${screen.name} preference was saved locally.`,
      'info',
    );
  };

  const renderedState = (
    <>
      {viewState === 'loading' && <LoadingState screen={screen} />}
      {viewState === 'empty' && (
        <EmptyState screen={screen} onReset={() => setViewState('ready')} />
      )}
      {viewState === 'error' && (
        <ErrorState
          screen={screen}
          onReset={() => setViewState('ready')}
          onAction={act}
        />
      )}
      {viewState === 'ready' && <ReadyPanel screen={screen} onAction={act} />}
    </>
  );

  const actionDialog = (
    <Modal
      open={modalOpen}
      onClose={() => setModalOpen(false)}
      title={`${pendingAction}: ${screen.name}`}
      description={screen.description}
      footer={
        <>
          <button
            className="button button--secondary"
            type="button"
            onClick={() => setModalOpen(false)}
          >
            Close
          </button>
          <button
            className={
              /archive|delete|revoke|rollback|cancel/i.test(pendingAction)
                ? 'button button--danger'
                : 'button button--primary'
            }
            type="button"
            onClick={confirmAction}
            disabled={!modalFormValid}
          >
            {pendingAction}
          </button>
        </>
      }
    >
      <div className="screen-action-dialog">
        <span className="screen-action-dialog__icon">
          {/archive|delete|revoke|rollback|cancel/i.test(pendingAction) ? (
            <AlertTriangle size={22} />
          ) : (
            <CheckCircle2 size={22} />
          )}
        </span>
        <div>
          <strong>Demo action review</strong>
          <p>
            This interaction changes local prototype state only. No production model,
            data, account, or external service will be modified.
          </p>
        </div>
      </div>
      <dl className="screen-action-dialog__metrics">
        {screen.metrics.map((metric) => (
          <div key={metric.label}>
            <dt>{metric.label}</dt>
            <dd>{metric.value}</dd>
          </div>
        ))}
      </dl>
      {screen.contentType === 'modal' && (
        <ModalFields screen={screen} onValidityChange={setModalFormValid} />
      )}
    </Modal>
  );

  if (screen.group === 'Authentication & onboarding') {
    return (
      <AuthLayout screen={screen}>
        <MetricsStrip screen={screen} />
        <StateSimulator value={viewState} onChange={setViewState} />
        <div className="auth-layout__content">{renderedState}</div>
        <div className="auth-layout__route-note">
          <span>Normal trigger</span>
          <strong>{screen.stateTrigger}</strong>
          <code>{screen.route}</code>
        </div>
        {actionDialog}
      </AuthLayout>
    );
  }

  return (
    <div className={`page screen-page screen-page--${screen.contentType}`}>
      <PageHeader
        eyebrow={screen.group}
        title={screen.name}
        description={screen.description}
        favourite={favourite}
        onFavourite={toggleFavourite}
        actions={
          <>
            {screen.actions.slice(1, 2).map((action) => (
              <button
                className="button button--secondary"
                type="button"
                key={action}
                onClick={() => act(action)}
              >
                {action}
              </button>
            ))}
            <button
              className="button button--primary"
              type="button"
              onClick={() => act(screen.actions[0])}
            >
              {screen.actions[0]}
            </button>
          </>
        }
      />
      <div className="page__body screen-page__body">
        <MetricsStrip screen={screen} />
        <StateSimulator value={viewState} onChange={setViewState} />
        <div className="screen-page__content">{renderedState}</div>
        <aside
          className="screen-context-card"
          aria-labelledby={`${screen.id}-context-title`}
        >
          <div>
            <span className="eyebrow">Prototype context</span>
            <h2 id={`${screen.id}-context-title`}>How to reach this state</h2>
            <p>{screen.stateTrigger}</p>
          </div>
          <dl>
            <div>
              <dt>Route</dt>
              <dd>
                <code>{screen.route}</code>
              </dd>
            </div>
            <div>
              <dt>Content</dt>
              <dd>{screen.contentType}</dd>
            </div>
            <div>
              <dt>Status</dt>
              <dd>
                <span className="status-pill status-pill--success">
                  <span />
                  {screen.status}
                </span>
              </dd>
            </div>
          </dl>
          <div className="screen-keywords" aria-label="Search keywords">
            {screen.keywords.map((keyword) => (
              <span className="badge badge--neutral" key={keyword}>
                {keyword}
              </span>
            ))}
          </div>
        </aside>
      </div>
      {actionDialog}
    </div>
  );
}
