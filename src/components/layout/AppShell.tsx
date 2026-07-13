import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import {
  Activity,
  BarChart3,
  Bell,
  BookOpen,
  Bot,
  Boxes,
  ChevronDown,
  ChevronRight,
  CircleDollarSign,
  Database,
  FileBarChart,
  FileClock,
  FlaskConical,
  Gauge,
  HelpCircle,
  Keyboard,
  Layers3,
  Menu,
  Moon,
  PanelLeftClose,
  PanelLeftOpen,
  PlugZap,
  Search,
  Settings,
  ShieldAlert,
  Sun,
  Users,
  X,
  Zap,
} from 'lucide-react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import Brand from '../common/Brand';
import DemoBadge from '../common/DemoBadge';
import CommandPalette from '../overlays/CommandPalette';
import {
  DASHBOARD_DATE_RANGES,
  useDateRange,
  useTheme,
  useToast,
  type DashboardDateRange,
} from '../../app/providers';
import { alerts } from '../../mocks/data';
import useFocusTrap from '../../hooks/useFocusTrap';

const navigation = [
  { label: 'Overview', icon: Gauge, to: '/' },
  { label: 'Analytics', icon: BarChart3, to: '/screen/analytics-performance-overview' },
  { label: 'Models', icon: Bot, to: '/screen/models-registry' },
  { label: 'Predictions', icon: Zap, to: '/screen/predictions-explorer' },
  { label: 'Datasets', icon: Database, to: '/screen/datasets-catalogue' },
  { label: 'Experiments', icon: FlaskConical, to: '/screen/experiments-list' },
  { label: 'Pipelines', icon: Layers3, to: '/screen/pipelines-list' },
  { label: 'Monitoring', icon: Activity, to: '/screen/monitoring-overview' },
  { label: 'Alerts', icon: ShieldAlert, to: '/screen/alerts-centre', count: 3 },
  { label: 'Reports', icon: FileBarChart, to: '/screen/reports-library' },
  { label: 'Usage & Costs', icon: CircleDollarSign, to: '/screen/usage-api' },
  { label: 'Team', icon: Users, to: '/screen/team-members' },
  { label: 'Audit Logs', icon: FileClock, to: '/screen/audit-logs' },
  { label: 'Integrations', icon: PlugZap, to: '/screen/integrations-catalogue' },
];

const secondaryNavigation = [
  { label: 'Screen Library', icon: Boxes, to: '/screens' },
  { label: 'Design System', icon: Keyboard, to: '/design-system' },
  { label: 'Settings', icon: Settings, to: '/screen/settings-organisation' },
  { label: 'Help', icon: BookOpen, to: '/screen/help-centre' },
];

export default function AppShell({ children }: { children: ReactNode }) {
  const [collapsed, setCollapsed] = useState(
    () => localStorage.getItem('cortex-sidebar') === 'collapsed',
  );
  const [mobileOpen, setMobileOpen] = useState(false);
  const [commandOpen, setCommandOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [workspaceOpen, setWorkspaceOpen] = useState(false);
  const [helpOpen, setHelpOpen] = useState(false);
  const [workspace, setWorkspace] = useState('Northstar AI');
  const [role, setRole] = useState('AI Operations Lead');
  const [readAlerts, setReadAlerts] = useState<string[]>([]);
  const mobileSidebarRef = useRef<HTMLElement>(null);
  const notificationDrawerRef = useRef<HTMLElement>(null);
  const { theme, toggleTheme } = useTheme();
  const { dateRange, setDateRange } = useDateRange();
  const { toast } = useToast();
  const location = useLocation();
  const navigate = useNavigate();
  const closeMobileNavigation = useCallback(() => setMobileOpen(false), []);
  const closeNotifications = useCallback(() => setNotificationsOpen(false), []);
  useFocusTrap(mobileSidebarRef, mobileOpen, closeMobileNavigation);
  useFocusTrap(notificationDrawerRef, notificationsOpen, closeNotifications);

  useEffect(() => {
    setMobileOpen(false);
    setProfileOpen(false);
    setHelpOpen(false);
  }, [location.pathname]);
  useEffect(() => {
    if (!commandOpen) return;
    setWorkspaceOpen(false);
    setProfileOpen(false);
    setHelpOpen(false);
    setNotificationsOpen(false);
  }, [commandOpen]);
  useEffect(() => {
    const handler = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setCommandOpen(true);
      }
      if (
        event.key === '/' &&
        !['INPUT', 'TEXTAREA'].includes((event.target as HTMLElement).tagName)
      ) {
        event.preventDefault();
        setCommandOpen(true);
      }
    };
    document.addEventListener('keydown', handler);
    return () => document.removeEventListener('keydown', handler);
  }, []);
  const toggleSidebar = useCallback(
    () =>
      setCollapsed((current) => {
        localStorage.setItem('cortex-sidebar', current ? 'expanded' : 'collapsed');
        return !current;
      }),
    [],
  );
  const unread = useMemo(
    () => alerts.filter((alert) => !readAlerts.includes(alert.id)).length,
    [readAlerts],
  );
  const chooseWorkspace = (nextWorkspace: string) => {
    setWorkspace(nextWorkspace);
    setWorkspaceOpen(false);
    toast('Workspace switched', `Now viewing ${nextWorkspace}.`, 'info');
  };

  const navContent = (
    <>
      <div className="sidebar__brand">
        <Brand compact={collapsed} />
        <button
          className="sidebar__collapse icon-button"
          type="button"
          onClick={toggleSidebar}
          aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
        >
          {collapsed ? <PanelLeftOpen size={18} /> : <PanelLeftClose size={18} />}
        </button>
        <button
          className="sidebar__mobile-close icon-button"
          type="button"
          onClick={closeMobileNavigation}
          aria-label="Close navigation"
        >
          <X size={18} />
        </button>
      </div>
      <div className="sidebar__workspace">
        <button
          type="button"
          onClick={() => setWorkspaceOpen((current) => !current)}
          aria-expanded={workspaceOpen}
        >
          <span className="workspace-logo">N</span>
          {!collapsed && (
            <span>
              <strong>{workspace}</strong>
              <small>Enterprise workspace</small>
            </span>
          )}
          {!collapsed && <ChevronDown size={15} />}
        </button>
        {workspaceOpen && !collapsed && (
          <div className="popover workspace-menu">
            <p className="menu-label">Switch workspace</p>
            {['Northstar AI', 'Meridian Labs', 'Sandbox'].map((item) => (
              <button type="button" key={item} onClick={() => chooseWorkspace(item)}>
                <span className="workspace-logo">{item[0]}</span>
                <span>
                  <strong>{item}</strong>
                  <small>
                    {item === 'Sandbox' ? 'Safe experiments' : 'Enterprise workspace'}
                  </small>
                </span>
                {workspace === item && <span className="status-dot" />}
              </button>
            ))}
          </div>
        )}
      </div>
      <nav className="sidebar__nav" aria-label="Primary navigation">
        <p className="sidebar__label">Workspace</p>
        {navigation.map((item) => (
          <NavLink
            key={item.label}
            to={item.to}
            end={item.to === '/'}
            title={collapsed ? item.label : undefined}
          >
            <item.icon size={18} aria-hidden="true" />
            <span>{item.label}</span>
            {item.count && <em>{item.count}</em>}
          </NavLink>
        ))}
        <p className="sidebar__label sidebar__label--second">Explore</p>
        {secondaryNavigation.map((item) => (
          <NavLink key={item.label} to={item.to}>
            <item.icon size={18} aria-hidden="true" />
            <span>{item.label}</span>
          </NavLink>
        ))}
      </nav>
      <div className="sidebar__footer">
        <DemoBadge compact={collapsed} />
        {!collapsed && <p>Synthetic data · Frontend demo</p>}
      </div>
    </>
  );

  return (
    <div className={`app-shell ${collapsed ? 'app-shell--collapsed' : ''}`}>
      <a className="skip-link" href="#main-content">
        Skip to main content
      </a>
      {mobileOpen && (
        <button
          className="mobile-scrim"
          type="button"
          onClick={closeMobileNavigation}
          aria-label="Close navigation overlay"
        />
      )}
      <aside
        ref={mobileSidebarRef}
        className={`sidebar ${mobileOpen ? 'sidebar--mobile-open' : ''}`}
        role={mobileOpen ? 'dialog' : undefined}
        aria-modal={mobileOpen ? 'true' : undefined}
        aria-label={mobileOpen ? 'Mobile navigation' : undefined}
      >
        {navContent}
      </aside>
      <header className="topbar">
        <div className="topbar__left">
          <button
            className="topbar__mobile-menu icon-button"
            type="button"
            onClick={() => setMobileOpen(true)}
            aria-label="Open navigation"
          >
            <Menu size={20} />
          </button>
          <button
            className="global-search"
            type="button"
            aria-label="Open command palette"
            onClick={() => setCommandOpen(true)}
          >
            <Search size={17} aria-hidden="true" />
            <span>Search Cortex…</span>
            <kbd>⌘ K</kbd>
          </button>
        </div>
        <div className="topbar__right">
          <label className="date-control">
            <span className="sr-only">Dashboard date range</span>
            <select
              value={dateRange}
              onChange={(event) => {
                const nextRange = event.target.value as DashboardDateRange;
                setDateRange(nextRange);
                toast(
                  'Date range updated',
                  `Showing ${nextRange.toLowerCase()}.`,
                  'info',
                );
              }}
            >
              {DASHBOARD_DATE_RANGES.map((range) => (
                <option key={range}>{range}</option>
              ))}
            </select>
          </label>
          <div className="topbar__popover-wrap">
            <button
              className="icon-button"
              type="button"
              onClick={() => setHelpOpen((current) => !current)}
              aria-label="Open help menu"
              aria-expanded={helpOpen}
            >
              <HelpCircle size={19} />
            </button>
            {helpOpen && (
              <div className="popover topbar-menu">
                <p className="menu-label">Help & resources</p>
                <Link to="/screen/help-centre">
                  <BookOpen size={16} />
                  Help centre
                </Link>
                <Link to="/screen/keyboard-shortcuts">
                  <Keyboard size={16} />
                  Keyboard shortcuts
                </Link>
                <button type="button" onClick={() => setCommandOpen(true)}>
                  <Search size={16} />
                  Search all screens
                </button>
              </div>
            )}
          </div>
          <button
            className="icon-button"
            type="button"
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
            aria-pressed={theme === 'dark'}
          >
            {theme === 'dark' ? <Sun size={19} /> : <Moon size={19} />}
          </button>
          <div className="topbar__popover-wrap">
            <button
              className="icon-button notification-button"
              type="button"
              onClick={() => setNotificationsOpen((current) => !current)}
              aria-label={`Notifications, ${unread} unread`}
              aria-expanded={notificationsOpen}
            >
              <Bell size={19} />
              {unread > 0 && <span>{unread}</span>}
            </button>
          </div>
          <div className="topbar__popover-wrap profile-wrap">
            <button
              className="profile-button"
              type="button"
              onClick={() => setProfileOpen((current) => !current)}
              aria-expanded={profileOpen}
            >
              <span className="avatar">MK</span>
              <span className="profile-button__copy">
                <strong>Mohit Khairanar</strong>
                <small>{role}</small>
              </span>
              <ChevronDown size={15} />
            </button>
            {profileOpen && (
              <div className="popover profile-menu">
                <div className="profile-menu__head">
                  <span className="avatar avatar--large">MK</span>
                  <span>
                    <strong>Mohit Khairanar</strong>
                    <small>mohit@demo.cortex</small>
                  </span>
                </div>
                <p className="menu-label">View as role</p>
                {['AI Operations Lead', 'ML Engineer', 'Executive Viewer'].map(
                  (item) => (
                    <button
                      type="button"
                      key={item}
                      onClick={() => {
                        setRole(item);
                        setProfileOpen(false);
                        toast(
                          'Role view changed',
                          `Previewing Cortex as ${item}.`,
                          'info',
                        );
                      }}
                    >
                      {item}
                      {role === item && <span className="status-dot" />}
                    </button>
                  ),
                )}
                <hr />
                <Link to="/screen/settings-personal-preferences">
                  <Settings size={16} />
                  Personal preferences
                </Link>
                <button
                  type="button"
                  disabled
                  title="Authentication is not connected in this frontend demo"
                >
                  Sign out <small>Demo only</small>
                </button>
              </div>
            )}
          </div>
        </div>
      </header>
      <main id="main-content" className="main-content" tabIndex={-1}>
        {children}
      </main>
      <CommandPalette open={commandOpen} onClose={() => setCommandOpen(false)} />
      {notificationsOpen && (
        <>
          <button
            className="drawer-scrim"
            type="button"
            aria-label="Close notifications"
            onClick={closeNotifications}
          />
          <aside
            ref={notificationDrawerRef}
            className="drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Notification centre"
          >
            <header>
              <div>
                <span className="eyebrow">Notification centre</span>
                <h2>Operational signals</h2>
              </div>
              <button
                className="icon-button"
                type="button"
                onClick={closeNotifications}
                aria-label="Close notifications"
              >
                <X size={18} />
              </button>
            </header>
            <div className="drawer__toolbar">
              <span>{unread} unread</span>
              <button
                type="button"
                className="text-button"
                onClick={() => setReadAlerts(alerts.map((alert) => alert.id))}
              >
                Mark all as read
              </button>
            </div>
            <div className="notification-list">
              {alerts.map((alert) => (
                <button
                  type="button"
                  key={alert.id}
                  className={readAlerts.includes(alert.id) ? 'is-read' : ''}
                  onClick={() => {
                    setReadAlerts((current) => [...new Set([...current, alert.id])]);
                    closeNotifications();
                    navigate('/screen/alert-details');
                  }}
                >
                  <span
                    className={`severity-dot severity-dot--${alert.severity.toLowerCase()}`}
                  />
                  <span>
                    <strong>{alert.title}</strong>
                    <small>
                      {alert.model} · {alert.createdAt}
                    </small>
                  </span>
                  <ChevronRight size={16} />
                </button>
              ))}
            </div>
            <footer>
              <Link to="/screen/alerts-centre" onClick={closeNotifications}>
                View alert centre <ChevronRight size={15} />
              </Link>
            </footer>
          </aside>
        </>
      )}
    </div>
  );
}
