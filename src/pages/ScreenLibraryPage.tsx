import { useMemo, useState } from 'react';
import {
  ArrowRight,
  Check,
  Grid3X3,
  List,
  Search,
  SlidersHorizontal,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import PageHeader from '../components/common/PageHeader';
import { SCREEN_COUNT, SCREEN_GROUPS, screenInventory } from '../mocks/screenInventory';

export default function ScreenLibraryPage() {
  const [query, setQuery] = useState('');
  const [group, setGroup] = useState('All groups');
  const [view, setView] = useState<'grid' | 'list'>('grid');
  const filtered = useMemo(
    () =>
      screenInventory.filter((screen) => {
        const matchesQuery =
          `${screen.name} ${screen.group} ${screen.description} ${screen.keywords.join(' ')}`
            .toLowerCase()
            .includes(query.trim().toLowerCase());
        return matchesQuery && (group === 'All groups' || screen.group === group);
      }),
    [query, group],
  );
  const groupCounts = useMemo(
    () =>
      Object.fromEntries(
        SCREEN_GROUPS.map((item) => [
          item,
          screenInventory.filter((screen) => screen.group === item).length,
        ]),
      ),
    [],
  );
  return (
    <div className="page screen-library-page">
      <PageHeader
        eyebrow="Product map"
        title="Screen Library"
        description={`Explore every one of the ${SCREEN_COUNT} implemented product screens and interaction states in the Cortex demo.`}
      />
      <div className="page__body">
        <section className="library-summary" aria-label="Screen completion summary">
          <div>
            <span className="library-ring">
              <strong>{SCREEN_COUNT}</strong>
              <small>screens</small>
            </span>
            <div>
              <span className="eyebrow">Implementation progress</span>
              <h2>All planned experiences are reachable</h2>
              <p>
                Eight workflow groups cover authentication, analytics, operations, and
                administration.
              </p>
            </div>
          </div>
          <div className="library-progress">
            <span>
              <strong>
                {SCREEN_COUNT} / {SCREEN_COUNT}
              </strong>
              <small>Implemented</small>
            </span>
            <div>
              <i style={{ width: '100%' }} />
            </div>
            <span className="status-pill status-pill--success">
              <Check size={11} />
              100% mapped
            </span>
          </div>
        </section>
        <section className="library-groups" aria-label="Screen groups">
          <button
            type="button"
            className={group === 'All groups' ? 'is-active' : ''}
            onClick={() => setGroup('All groups')}
          >
            <span>All</span>
            <strong>{SCREEN_COUNT}</strong>
          </button>
          {SCREEN_GROUPS.map((item) => (
            <button
              type="button"
              key={item}
              className={group === item ? 'is-active' : ''}
              onClick={() => setGroup(item)}
            >
              <span>{item.replace(' & ', ' + ')}</span>
              <strong>{groupCounts[item]}</strong>
            </button>
          ))}
        </section>
        <div className="library-toolbar">
          <label className="library-search">
            <Search size={17} aria-hidden="true" />
            <input
              type="search"
              aria-label="Search screens"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search by screen, workflow, action, or keyword…"
            />
            {query && (
              <button type="button" onClick={() => setQuery('')}>
                Clear
              </button>
            )}
          </label>
          <label className="library-filter">
            <SlidersHorizontal size={16} aria-hidden="true" />
            <span className="sr-only">Filter screen group</span>
            <select value={group} onChange={(event) => setGroup(event.target.value)}>
              <option>All groups</option>
              {SCREEN_GROUPS.map((item) => (
                <option key={item}>{item}</option>
              ))}
            </select>
          </label>
          <div className="view-toggle" role="group" aria-label="Screen layout">
            <button
              type="button"
              aria-label="Grid view"
              aria-pressed={view === 'grid'}
              onClick={() => setView('grid')}
            >
              <Grid3X3 size={16} />
            </button>
            <button
              type="button"
              aria-label="List view"
              aria-pressed={view === 'list'}
              onClick={() => setView('list')}
            >
              <List size={16} />
            </button>
          </div>
        </div>
        <div className="library-results-head">
          <p>
            <strong>{filtered.length}</strong> screens
            {group !== 'All groups' && (
              <>
                {' '}
                in <b>{group}</b>
              </>
            )}
          </p>
          <span>
            <span className="status-dot" /> Every item is interactive
          </span>
        </div>
        {filtered.length > 0 ? (
          <div className={`screen-grid screen-grid--${view}`}>
            {filtered.map((screen) => (
              <Link className="screen-card" to={screen.route} key={screen.id}>
                <div className="screen-card__top">
                  <span className="screen-number">
                    {String(screen.ordinal).padStart(2, '0')}
                  </span>
                  <span className={`content-type content-type--${screen.contentType}`}>
                    {screen.contentType}
                  </span>
                  <span className="status-pill status-pill--success">
                    <span />
                    Live
                  </span>
                </div>
                <div className="screen-card__body">
                  <span className="screen-card__group">{screen.group}</span>
                  <h2>{screen.name}</h2>
                  <p>{screen.description}</p>
                </div>
                <div className="screen-card__metrics">
                  {screen.metrics.slice(0, 2).map((metric) => (
                    <span key={metric.label}>
                      <small>{metric.label}</small>
                      <strong>{metric.value}</strong>
                    </span>
                  ))}
                </div>
                <footer>
                  <span>{screen.stateTrigger}</span>
                  <ArrowRight size={16} />
                </footer>
              </Link>
            ))}
          </div>
        ) : (
          <section className="library-empty">
            <Search size={28} />
            <h2>No screens match your search</h2>
            <p>Try a broader workflow term or clear the current group filter.</p>
            <button
              className="button button--secondary"
              type="button"
              onClick={() => {
                setQuery('');
                setGroup('All groups');
              }}
            >
              Clear all filters
            </button>
          </section>
        )}
      </div>
    </div>
  );
}
