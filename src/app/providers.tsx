/* eslint-disable react-refresh/only-export-components */
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';

type Theme = 'light' | 'dark';

export const DASHBOARD_DATE_RANGES = [
  'Last 7 days',
  'Last 30 days',
  'Last 90 days',
  'Year to date',
] as const;

export type DashboardDateRange = (typeof DASHBOARD_DATE_RANGES)[number];

interface ThemeContextValue {
  theme: Theme;
  toggleTheme: () => void;
}

interface Toast {
  id: number;
  title: string;
  message?: string;
  tone?: 'success' | 'info' | 'warning';
}

interface ToastContextValue {
  toast: (title: string, message?: string, tone?: Toast['tone']) => void;
}

interface DateRangeContextValue {
  dateRange: DashboardDateRange;
  setDateRange: (dateRange: DashboardDateRange) => void;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);
const ToastContext = createContext<ToastContextValue | null>(null);
const DateRangeContext = createContext<DateRangeContextValue | null>(null);

export function useTheme() {
  const value = useContext(ThemeContext);
  if (!value) throw new Error('useTheme must be used inside AppProviders');
  return value;
}

export function useToast() {
  const value = useContext(ToastContext);
  if (!value) throw new Error('useToast must be used inside AppProviders');
  return value;
}

export function useDateRange() {
  const value = useContext(DateRangeContext);
  if (!value) throw new Error('useDateRange must be used inside AppProviders');
  return value;
}

export default function AppProviders({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<Theme>(
    () => (localStorage.getItem('cortex-theme') as Theme) || 'dark',
  );
  const [dateRange, setDateRange] = useState<DashboardDateRange>('Last 30 days');
  const [toasts, setToasts] = useState<Toast[]>([]);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.documentElement.style.colorScheme = theme;
    localStorage.setItem('cortex-theme', theme);
  }, [theme]);

  const toggleTheme = useCallback(
    () => setTheme((current) => (current === 'dark' ? 'light' : 'dark')),
    [],
  );
  const toast = useCallback(
    (title: string, message?: string, tone: Toast['tone'] = 'success') => {
      const id = Date.now();
      setToasts((current) => [...current, { id, title, message, tone }]);
      window.setTimeout(
        () => setToasts((current) => current.filter((item) => item.id !== id)),
        4200,
      );
    },
    [],
  );

  const themeValue = useMemo(() => ({ theme, toggleTheme }), [theme, toggleTheme]);
  const dateRangeValue = useMemo(() => ({ dateRange, setDateRange }), [dateRange]);
  const toastValue = useMemo(() => ({ toast }), [toast]);

  return (
    <ThemeContext.Provider value={themeValue}>
      <DateRangeContext.Provider value={dateRangeValue}>
        <ToastContext.Provider value={toastValue}>
          {children}
          <div
            className="toast-region"
            role="region"
            aria-live="polite"
            aria-label="Notifications"
          >
            {toasts.map((item) => (
              <div className={`toast toast--${item.tone}`} key={item.id} role="status">
                <span className="toast__icon" aria-hidden="true">
                  ✓
                </span>
                <div>
                  <strong>{item.title}</strong>
                  {item.message && <p>{item.message}</p>}
                </div>
                <button
                  type="button"
                  aria-label="Dismiss notification"
                  onClick={() =>
                    setToasts((current) =>
                      current.filter((toastItem) => toastItem.id !== item.id),
                    )
                  }
                >
                  ×
                </button>
              </div>
            ))}
          </div>
        </ToastContext.Provider>
      </DateRangeContext.Provider>
    </ThemeContext.Provider>
  );
}
