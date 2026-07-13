import { useCallback, useId, useRef, useState, type KeyboardEvent } from 'react';
import {
  AlertTriangle,
  Bell,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  CircleHelp,
  Command,
  Copy,
  Download,
  Info,
  Layers3,
  Plus,
  Search,
  Settings2,
  Sparkles,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import PageHeader from '../components/common/PageHeader';
import Modal from '../components/overlays/Modal';
import { useToast } from '../app/providers';
import useFocusTrap from '../hooks/useFocusTrap';

const colours = [
  { name: 'Primary 500', token: '--primary', value: '#6D5DFC' },
  { name: 'Cyan 500', token: '--cyan', value: '#18B6D9' },
  { name: 'Emerald 500', token: '--success', value: '#2BC98F' },
  { name: 'Amber 500', token: '--warning', value: '#F6A938' },
  { name: 'Red 500', token: '--danger', value: '#F25F6B' },
  { name: 'Surface raised', token: '--surface-raised', value: 'Adaptive' },
];

const designSystemTabs = ['Components', 'Usage', 'Accessibility'] as const;
type DesignSystemTab = (typeof designSystemTabs)[number];

export default function DesignSystemPage() {
  const [tab, setTab] = useState<DesignSystemTab>('Components');
  const [modalOpen, setModalOpen] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [checked, setChecked] = useState(true);
  const [toggle, setToggle] = useState(true);
  const [radio, setRadio] = useState('standard');
  const [loading, setLoading] = useState(false);
  const [page, setPage] = useState(1);
  const tabIdPrefix = useId();
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const drawerRef = useRef<HTMLElement>(null);
  const { toast } = useToast();
  const closeDrawer = useCallback(() => setDrawerOpen(false), []);
  useFocusTrap(drawerRef, drawerOpen, closeDrawer);
  const simulateLoading = () => {
    setLoading(true);
    window.setTimeout(() => {
      setLoading(false);
      toast('Content loaded', 'The skeleton simulator completed.', 'success');
    }, 1500);
  };
  const copyToken = (token: string) => {
    navigator.clipboard?.writeText(`var(${token})`);
    toast('Token copied', `var(${token})`, 'info');
  };
  const tabId = (item: DesignSystemTab) => `${tabIdPrefix}-${item.toLowerCase()}-tab`;
  const panelId = (item: DesignSystemTab) =>
    `${tabIdPrefix}-${item.toLowerCase()}-panel`;
  const handleTabKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    let nextIndex: number | undefined;
    if (event.key === 'ArrowRight') nextIndex = (index + 1) % designSystemTabs.length;
    if (event.key === 'ArrowLeft')
      nextIndex = (index - 1 + designSystemTabs.length) % designSystemTabs.length;
    if (event.key === 'Home') nextIndex = 0;
    if (event.key === 'End') nextIndex = designSystemTabs.length - 1;
    if (nextIndex === undefined) return;

    event.preventDefault();
    setTab(designSystemTabs[nextIndex]);
    tabRefs.current[nextIndex]?.focus();
  };
  return (
    <div className="page design-system-page">
      <PageHeader
        eyebrow="Foundations & components"
        title="Cortex Design System"
        description="A living reference for accessible, data-dense enterprise product experiences."
        actions={
          <>
            <a
              className="button button--secondary"
              href="./design-tokens.json"
              download
            >
              <Download size={16} />
              Tokens JSON
            </a>
            <button
              className="button button--primary"
              type="button"
              onClick={() =>
                toast(
                  'Component notes copied',
                  'Implementation guidance is ready to paste.',
                  'success',
                )
              }
            >
              <Copy size={16} />
              Copy guidance
            </button>
          </>
        }
      />
      <div className="page__body">
        <nav className="anchor-nav" aria-label="Design system sections">
          <a href="#foundations">Foundations</a>
          <a href="#actions">Actions</a>
          <a href="#forms">Forms</a>
          <a href="#data-display">Data display</a>
          <a href="#feedback">Feedback</a>
          <a href="#overlays">Overlays</a>
        </nav>
        <section id="foundations" className="ds-section">
          <div className="ds-section__head">
            <span>01</span>
            <div>
              <h2>Foundations</h2>
              <p>
                Semantic decisions that hold across both themes and all supported
                breakpoints.
              </p>
            </div>
          </div>
          <div className="ds-card">
            <header>
              <div>
                <h3>Colour tokens</h3>
                <p>
                  Purpose-led roles preserve meaning across light and dark contexts.
                </p>
              </div>
              <span className="status-pill status-pill--success">
                <span />
                AA-oriented pairs
              </span>
            </header>
            <div className="swatch-grid">
              {colours.map((colour) => (
                <button
                  type="button"
                  key={colour.name}
                  onClick={() => copyToken(colour.token)}
                >
                  <span
                    className="swatch"
                    style={{ background: `var(${colour.token})` }}
                  />
                  <span>
                    <strong>{colour.name}</strong>
                    <code>{colour.token}</code>
                    <small>{colour.value}</small>
                  </span>
                  <Copy size={14} />
                </button>
              ))}
            </div>
          </div>
          <div className="ds-two-col">
            <div className="ds-card">
              <header>
                <div>
                  <h3>Typography scale</h3>
                  <p>Inter-like system typography optimised for product UI.</p>
                </div>
              </header>
              <div className="type-specimens">
                <div className="type-display">Enterprise intelligence</div>
                <div className="type-h1">Executive overview</div>
                <div className="type-h2">Model performance</div>
                <div className="type-h3">Operational signals</div>
                <div className="type-body">
                  The quick brown fox validates each model endpoint.
                </div>
                <div className="type-caption">LABEL · 12PX / 600</div>
              </div>
            </div>
            <div className="ds-card">
              <header>
                <div>
                  <h3>Spacing, shape & elevation</h3>
                  <p>Four-pixel base grid with restrained elevation.</p>
                </div>
              </header>
              <div className="spacing-list">
                {[4, 8, 12, 16, 24, 32].map((size) => (
                  <div key={size}>
                    <code>{size}px</code>
                    <span style={{ width: size * 2 }} />
                  </div>
                ))}
              </div>
              <div className="radius-specimens">
                <span>8</span>
                <span>12</span>
                <span>16</span>
                <span>∞</span>
              </div>
              <div className="elevation-specimens">
                <span>Surface</span>
                <span>Raised</span>
                <span>Overlay</span>
              </div>
            </div>
          </div>
        </section>
        <section id="actions" className="ds-section">
          <div className="ds-section__head">
            <span>02</span>
            <div>
              <h2>Actions & navigation</h2>
              <p>Clear hierarchy, comfortable targets, and visible keyboard focus.</p>
            </div>
          </div>
          <div className="ds-card">
            <header>
              <div>
                <h3>Buttons</h3>
                <p>Use one primary action per decision area.</p>
              </div>
            </header>
            <div className="component-row">
              <button className="button button--primary" type="button">
                <Plus size={16} />
                Primary action
              </button>
              <button className="button button--secondary" type="button">
                <Upload size={16} />
                Secondary
              </button>
              <button className="button button--danger" type="button">
                <Trash2 size={16} />
                Destructive
              </button>
              <button className="button button--ghost" type="button">
                Ghost action
              </button>
              <button className="button button--primary" type="button" disabled>
                Disabled
              </button>
              <button
                className="icon-button"
                type="button"
                aria-label="Notification example"
              >
                <Bell size={18} />
              </button>
              <span className="tooltip-wrap">
                <button
                  className="icon-button"
                  type="button"
                  aria-describedby="tooltip-example"
                >
                  <CircleHelp size={18} />
                </button>
                <span className="tooltip" role="tooltip" id="tooltip-example">
                  Helpful context appears on hover or focus.
                </span>
              </span>
            </div>
            <div className="component-row">
              <button className="button button--primary button--small" type="button">
                Small
              </button>
              <button className="button button--primary" type="button">
                Medium
              </button>
              <button className="button button--primary button--large" type="button">
                Large button
              </button>
            </div>
          </div>
          <div className="ds-two-col">
            <div className="ds-card">
              <header>
                <div>
                  <h3>Tabs</h3>
                  <p>Use for parallel views, not sequential steps.</p>
                </div>
              </header>
              <div
                className="tabs"
                role="tablist"
                aria-label="Design system guidance"
                aria-orientation="horizontal"
              >
                {designSystemTabs.map((item, index) => (
                  <button
                    type="button"
                    role="tab"
                    key={item}
                    id={tabId(item)}
                    aria-controls={panelId(item)}
                    aria-selected={tab === item}
                    tabIndex={tab === item ? 0 : -1}
                    ref={(node) => {
                      tabRefs.current[index] = node;
                    }}
                    onClick={() => setTab(item)}
                    onKeyDown={(event) => handleTabKeyDown(event, index)}
                  >
                    {item}
                  </button>
                ))}
              </div>
              <div
                className="tab-demo"
                role="tabpanel"
                id={panelId(tab)}
                aria-labelledby={tabId(tab)}
                tabIndex={0}
              >
                <strong>{tab}</strong>
                <p>
                  {tab === 'Components'
                    ? 'Reusable primitives and composed patterns.'
                    : tab === 'Usage'
                      ? 'Guidance keeps product decisions consistent.'
                      : 'Keyboard, contrast, labels, and motion considerations.'}
                </p>
              </div>
            </div>
            <div className="ds-card">
              <header>
                <div>
                  <h3>Breadcrumbs & pagination</h3>
                  <p>Location and traversal patterns for deep workflows.</p>
                </div>
              </header>
              <nav className="breadcrumbs" aria-label="Example breadcrumb">
                <span>Models</span>
                <ChevronRight size={14} />
                <span>Churn Sentinel</span>
                <ChevronRight size={14} />
                <strong>Performance</strong>
              </nav>
              <div className="pagination-demo">
                <button
                  className="icon-button icon-button--small"
                  type="button"
                  disabled={page === 1}
                  onClick={() => setPage((current) => current - 1)}
                  aria-label="Previous example page"
                >
                  <ChevronLeft size={16} />
                </button>
                {[1, 2, 3].map((item) => (
                  <button
                    type="button"
                    aria-current={page === item ? 'page' : undefined}
                    key={item}
                    onClick={() => setPage(item)}
                  >
                    {item}
                  </button>
                ))}
                <button
                  className="icon-button icon-button--small"
                  type="button"
                  disabled={page === 3}
                  onClick={() => setPage((current) => current + 1)}
                  aria-label="Next example page"
                >
                  <ChevronRight size={16} />
                </button>
              </div>
            </div>
          </div>
        </section>
        <section id="forms" className="ds-section">
          <div className="ds-section__head">
            <span>03</span>
            <div>
              <h2>Forms & controls</h2>
              <p>
                Labels remain visible, errors are actionable, and state is never
                colour-only.
              </p>
            </div>
          </div>
          <div className="ds-card">
            <header>
              <div>
                <h3>Input controls</h3>
                <p>Consistent geometry across data entry and filtering.</p>
              </div>
              <span className="badge badge--neutral">44px targets</span>
            </header>
            <div className="form-grid">
              <label className="field">
                <span>Model name</span>
                <input defaultValue="Churn Sentinel" />
                <small>Choose a concise, recognisable name.</small>
              </label>
              <label className="field">
                <span>Environment</span>
                <span className="select-wrap">
                  <select defaultValue="production">
                    <option value="production">Production</option>
                    <option value="staging">Staging</option>
                    <option value="development">Development</option>
                  </select>
                  <ChevronDown size={15} />
                </span>
              </label>
              <label className="field">
                <span>Search endpoints</span>
                <span className="input-with-icon">
                  <Search size={16} />
                  <input placeholder="Name, owner, or tag" />
                </span>
              </label>
              <label className="field">
                <span>Evaluation date</span>
                <input type="date" defaultValue="2026-07-12" />
              </label>
              <label className="field field--wide">
                <span>Release notes</span>
                <textarea
                  rows={3}
                  defaultValue="Improved calibration for high-risk account segments."
                />
                <small>Markdown is supported in production implementations.</small>
              </label>
              <label className="field field--error">
                <span>Endpoint URL</span>
                <input
                  defaultValue="not-a-valid-url"
                  aria-invalid="true"
                  aria-describedby="url-error"
                />
                <small id="url-error">
                  <AlertTriangle size={13} />
                  Enter a complete HTTPS endpoint.
                </small>
              </label>
            </div>
            <div className="choice-row">
              <label className="checkbox">
                <input
                  type="checkbox"
                  checked={checked}
                  onChange={(event) => setChecked(event.target.checked)}
                />
                <span>
                  <Check size={13} />
                </span>
                Send deployment notification
              </label>
              <fieldset>
                <legend>Review mode</legend>
                <label className="radio">
                  <input
                    type="radio"
                    name="mode"
                    checked={radio === 'standard'}
                    onChange={() => setRadio('standard')}
                  />
                  <span />
                  Standard
                </label>
                <label className="radio">
                  <input
                    type="radio"
                    name="mode"
                    checked={radio === 'strict'}
                    onChange={() => setRadio('strict')}
                  />
                  <span />
                  Strict
                </label>
              </fieldset>
              <label className="switch">
                <button
                  type="button"
                  role="switch"
                  aria-checked={toggle}
                  onClick={() => setToggle((current) => !current)}
                >
                  <span />
                </button>
                <span>
                  <strong>Drift monitoring</strong>
                  <small>{toggle ? 'Enabled' : 'Disabled'}</small>
                </span>
              </label>
            </div>
          </div>
        </section>
        <section id="data-display" className="ds-section">
          <div className="ds-section__head">
            <span>04</span>
            <div>
              <h2>Data display</h2>
              <p>
                Dense information remains legible through hierarchy and progressive
                disclosure.
              </p>
            </div>
          </div>
          <div className="ds-three-col">
            <article className="specimen-stat">
              <span>Prediction volume</span>
              <strong>9.42M</strong>
              <em>↑ 12.4%</em>
              <small>Last 30 days</small>
            </article>
            <article className="specimen-stat">
              <span>Model accuracy</span>
              <strong>95.8%</strong>
              <em>↑ 0.6pp</em>
              <small>Weighted average</small>
            </article>
            <article className="specimen-stat">
              <span>P95 latency</span>
              <strong>138 ms</strong>
              <em className="is-warning">18 ms above target</em>
              <small>All regions</small>
            </article>
          </div>
          <div className="ds-card">
            <header>
              <div>
                <h3>Badges & status indicators</h3>
                <p>Icons or text reinforce every semantic colour.</p>
              </div>
            </header>
            <div className="component-row">
              <span className="status-pill status-pill--success">
                <span />
                Healthy
              </span>
              <span className="status-pill status-pill--warning">
                <span />
                Watch
              </span>
              <span className="status-pill status-pill--danger">
                <span />
                Critical
              </span>
              <span className="status-pill status-pill--info">
                <span />
                Running
              </span>
              <span className="badge badge--indigo">Enterprise</span>
              <span className="badge badge--neutral">v4.8.2</span>
            </div>
          </div>
          <div className="ds-card">
            <header>
              <div>
                <h3>Table</h3>
                <p>Sortable columns, row selection, and responsive overflow.</p>
              </div>
              <button className="button button--secondary button--small" type="button">
                <Settings2 size={15} />
                Columns
              </button>
            </header>
            <div className="table-scroll">
              <table>
                <thead>
                  <tr>
                    <th>
                      <input type="checkbox" aria-label="Select all example rows" />
                    </th>
                    <th>Model</th>
                    <th>Status</th>
                    <th>Accuracy</th>
                    <th>Latency</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>
                      <input type="checkbox" aria-label="Select Churn Sentinel" />
                    </td>
                    <td>
                      <strong>Churn Sentinel</strong>
                    </td>
                    <td>
                      <span className="status-pill status-pill--success">
                        <span />
                        Healthy
                      </span>
                    </td>
                    <td>94.8%</td>
                    <td>118 ms</td>
                  </tr>
                  <tr>
                    <td>
                      <input type="checkbox" aria-label="Select Support Copilot" />
                    </td>
                    <td>
                      <strong>Support Copilot</strong>
                    </td>
                    <td>
                      <span className="status-pill status-pill--danger">
                        <span />
                        Critical
                      </span>
                    </td>
                    <td>88.6%</td>
                    <td>684 ms</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </section>
        <section id="feedback" className="ds-section">
          <div className="ds-section__head">
            <span>05</span>
            <div>
              <h2>Feedback & states</h2>
              <p>
                Every wait, success, absence, and failure explains what happens next.
              </p>
            </div>
          </div>
          <div className="state-grid">
            <div className="state-card state-card--success">
              <span>
                <Check size={20} />
              </span>
              <strong>Deployment ready</strong>
              <p>All preflight checks passed for version 4.8.2.</p>
              <button className="text-button" type="button">
                View release
              </button>
            </div>
            <div className="state-card state-card--warning">
              <span>
                <AlertTriangle size={20} />
              </span>
              <strong>Quality threshold missed</strong>
              <p>Two required fields exceed the missing-value limit.</p>
              <button className="text-button" type="button">
                Review issues
              </button>
            </div>
            <div className="state-card">
              <span>
                <Layers3 size={20} />
              </span>
              <strong>No saved views yet</strong>
              <p>Save a filter combination to return to it quickly.</p>
              <button className="button button--secondary button--small" type="button">
                <Plus size={15} />
                Create view
              </button>
            </div>
          </div>
          <div className="ds-card">
            <header>
              <div>
                <h3>Skeleton loader</h3>
                <p>Preserves page structure during short waits.</p>
              </div>
              <button
                className="button button--secondary button--small"
                type="button"
                onClick={simulateLoading}
              >
                {loading ? 'Loading…' : 'Simulate loading'}
              </button>
            </header>
            {loading ? (
              <div className="skeleton-demo" aria-label="Loading content">
                <span />
                <span />
                <span />
                <span />
              </div>
            ) : (
              <div className="loaded-demo">
                <span>
                  <Sparkles size={18} />
                </span>
                <div>
                  <strong>Content is ready</strong>
                  <p>Use the simulator to inspect the loading transition.</p>
                </div>
              </div>
            )}
          </div>
          <div className="component-row">
            <button
              className="button button--secondary"
              type="button"
              onClick={() =>
                toast(
                  'Changes saved',
                  'The notification uses a polite live region.',
                  'success',
                )
              }
            >
              Show success toast
            </button>
            <button
              className="button button--secondary"
              type="button"
              onClick={() =>
                toast(
                  'Review recommended',
                  'One configuration uses a demo default.',
                  'warning',
                )
              }
            >
              Show warning toast
            </button>
            <button
              className="button button--secondary"
              type="button"
              onClick={() =>
                toast('Context updated', 'This is an informational message.', 'info')
              }
            >
              Show info toast
            </button>
          </div>
        </section>
        <section id="overlays" className="ds-section">
          <div className="ds-section__head">
            <span>06</span>
            <div>
              <h2>Overlays</h2>
              <p>Layered actions use clear escape paths and restore focus on close.</p>
            </div>
          </div>
          <div className="ds-card">
            <header>
              <div>
                <h3>Dialogs, drawers & menus</h3>
                <p>Choose the lightest overlay that matches the task.</p>
              </div>
            </header>
            <div className="component-row">
              <button
                className="button button--primary"
                type="button"
                onClick={() => setModalOpen(true)}
              >
                <Plus size={16} />
                Open modal
              </button>
              <button
                className="button button--secondary"
                type="button"
                onClick={() => setDrawerOpen(true)}
              >
                <Layers3 size={16} />
                Open drawer
              </button>
              <span className="command-hint">
                <Command size={15} />
                Press <kbd>⌘ K</kbd> for the command palette
              </span>
            </div>
          </div>
        </section>
      </div>
      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title="Archive model?"
        description="Churn Sentinel will be removed from active views. Historical data remains available."
        footer={
          <>
            <button
              className="button button--secondary"
              type="button"
              onClick={() => setModalOpen(false)}
            >
              Cancel
            </button>
            <button
              className="button button--danger"
              type="button"
              onClick={() => {
                setModalOpen(false);
                toast(
                  'Model archived',
                  'The demonstration state was updated.',
                  'success',
                );
              }}
            >
              Archive model
            </button>
          </>
        }
      >
        <div className="inline-notice">
          <Info size={17} />
          <p>
            This confirmation demonstrates destructive-action hierarchy and focus
            management.
          </p>
        </div>
      </Modal>
      {drawerOpen && (
        <>
          <button
            className="drawer-scrim"
            type="button"
            onClick={closeDrawer}
            aria-label="Close example drawer"
          />
          <aside
            ref={drawerRef}
            className="drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Example details drawer"
          >
            <header>
              <div>
                <span className="eyebrow">Component anatomy</span>
                <h2>Details drawer</h2>
              </div>
              <button
                className="icon-button"
                type="button"
                onClick={closeDrawer}
                aria-label="Close drawer"
              >
                <X size={18} />
              </button>
            </header>
            <div className="drawer__content">
              <p>
                Drawers preserve the current page context while supporting focused
                inspection or editing.
              </p>
              <dl className="definition-list">
                <div>
                  <dt>Width</dt>
                  <dd>420 px desktop</dd>
                </div>
                <div>
                  <dt>Dismissal</dt>
                  <dd>Close, Escape, scrim</dd>
                </div>
                <div>
                  <dt>Focus</dt>
                  <dd>Trapped while open</dd>
                </div>
                <div>
                  <dt>Mobile</dt>
                  <dd>Full viewport width</dd>
                </div>
              </dl>
            </div>
          </aside>
        </>
      )}
    </div>
  );
}
