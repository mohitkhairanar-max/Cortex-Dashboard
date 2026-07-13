import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  Command,
  FileStack,
  LayoutDashboard,
  Search,
  X,
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { screenInventory } from '../../mocks/screenInventory';
import useFocusTrap from '../../hooks/useFocusTrap';

export default function CommandPalette({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);
  const dialogRef = useRef<HTMLElement>(null);
  const navigate = useNavigate();
  useFocusTrap(dialogRef, open, onClose);
  useEffect(() => {
    if (!open) return;
    setQuery('');
    window.setTimeout(() => inputRef.current?.focus(), 0);
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleKey);
    return () => document.removeEventListener('keydown', handleKey);
  }, [open, onClose]);
  const results = useMemo(
    () =>
      screenInventory
        .filter((screen) =>
          `${screen.name} ${screen.group} ${screen.description}`
            .toLowerCase()
            .includes(query.toLowerCase()),
        )
        .slice(0, 7),
    [query],
  );
  if (!open) return null;
  const go = (route: string) => {
    navigate(route);
    onClose();
  };
  return (
    <div
      className="command-backdrop"
      onMouseDown={(event) => {
        if (event.currentTarget === event.target) onClose();
      }}
    >
      <section
        ref={dialogRef}
        className="command-palette"
        role="dialog"
        aria-modal="true"
        aria-label="Command palette"
      >
        <div className="command-palette__search">
          <Search size={19} aria-hidden="true" />
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search screens, models, reports…"
            aria-label="Search commands"
          />
          <kbd>ESC</kbd>
          <button
            className="icon-button icon-button--small"
            type="button"
            onClick={onClose}
            aria-label="Close command palette"
          >
            <X size={16} />
          </button>
        </div>
        <div className="command-palette__body">
          {!query && (
            <>
              <p className="menu-label">Quick actions</p>
              <button type="button" onClick={() => go('/')}>
                <LayoutDashboard size={17} />
                <span>
                  <strong>Open executive overview</strong>
                  <small>Operational summary and model health</small>
                </span>
                <ArrowRight size={16} />
              </button>
              <button type="button" onClick={() => go('/screens')}>
                <FileStack size={17} />
                <span>
                  <strong>Browse screen library</strong>
                  <small>Explore all 90 product screens and states</small>
                </span>
                <ArrowRight size={16} />
              </button>
            </>
          )}
          <p className="menu-label">
            {query ? `${results.length} matching screens` : 'Recently viewed'}
          </p>
          {results.slice(0, query ? 7 : 3).map((screen) => (
            <button type="button" key={screen.id} onClick={() => go(screen.route)}>
              <Command size={17} />
              <span>
                <strong>{screen.name}</strong>
                <small>{screen.group}</small>
              </span>
              <ArrowRight size={16} />
            </button>
          ))}
          {results.length === 0 && (
            <div className="empty-compact">
              <Search size={24} />
              <strong>No matching screens</strong>
              <span>Try a model, workflow, or admin term.</span>
            </div>
          )}
        </div>
        <footer>
          <span>
            <kbd>Tab</kbd> Navigate
          </span>
          <span>
            <kbd>↵</kbd> Open
          </span>
          <span>90 screens indexed</span>
        </footer>
      </section>
    </div>
  );
}
