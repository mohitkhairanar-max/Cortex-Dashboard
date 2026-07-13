import { useMemo, useState } from 'react';
import {
  ArrowDown,
  ArrowUp,
  ArrowUpDown,
  ChevronLeft,
  ChevronRight,
  Download,
  Filter,
  Search,
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { models } from '../../mocks/data';
import {
  downloadCsv,
  filterRows,
  formatCompactNumber,
  sortRows,
  statusTone,
} from '../../lib/utils';
import { useToast } from '../../app/providers';
import type { Model } from '../../types';

type SortKey = keyof Pick<
  Model,
  'name' | 'status' | 'accuracy' | 'requests' | 'latency'
>;

export default function ModelTable({ compact = false }: { compact?: boolean }) {
  const [query, setQuery] = useState('');
  const [status, setStatus] = useState('All');
  const [sortKey, setSortKey] = useState<SortKey>('requests');
  const [direction, setDirection] = useState<'asc' | 'desc'>('desc');
  const [page, setPage] = useState(1);
  const [selected, setSelected] = useState<string[]>([]);
  const navigate = useNavigate();
  const { toast } = useToast();
  const pageSize = compact ? 4 : 5;
  const filtered = useMemo(() => {
    const queryRows = filterRows(models, query, ['name', 'task', 'owner', 'status']);
    const statusRows =
      status === 'All'
        ? queryRows
        : queryRows.filter((model) => model.status === status);
    return sortRows(statusRows, sortKey, direction);
  }, [query, status, sortKey, direction]);
  const pages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const visible = filtered.slice((page - 1) * pageSize, page * pageSize);
  const toggleSort = (key: SortKey) => {
    setSortKey(key);
    setDirection((current) => (sortKey === key && current === 'asc' ? 'desc' : 'asc'));
  };
  const renderSortIcon = (column: SortKey) =>
    sortKey === column ? (
      direction === 'asc' ? (
        <ArrowUp size={13} />
      ) : (
        <ArrowDown size={13} />
      )
    ) : (
      <ArrowUpDown size={13} />
    );
  const selectAll = () =>
    setSelected((current) =>
      visible.every((item) => current.includes(item.id))
        ? current.filter((id) => !visible.some((item) => item.id === id))
        : [...new Set([...current, ...visible.map((item) => item.id)])],
    );
  const exportRows = () => {
    downloadCsv(
      'cortex-models-demo.csv',
      (selected.length
        ? models.filter((model) => selected.includes(model.id))
        : filtered) as unknown as Record<string, unknown>[],
    );
    toast(
      'CSV exported',
      `${selected.length || filtered.length} demo model records were prepared.`,
      'success',
    );
  };

  return (
    <section className="table-card" aria-labelledby="model-table-title">
      <header className="table-card__header">
        <div>
          <h2 id="model-table-title">Model operations</h2>
          <p>Production-like model endpoints across the demo workspace.</p>
        </div>
        <button
          className="button button--secondary button--small"
          type="button"
          onClick={exportRows}
        >
          <Download size={15} />
          Export CSV
        </button>
      </header>
      {!compact && (
        <div className="table-toolbar">
          <label className="search-field">
            <Search size={16} aria-hidden="true" />
            <span className="sr-only">Search models</span>
            <input
              value={query}
              onChange={(event) => {
                setQuery(event.target.value);
                setPage(1);
              }}
              placeholder="Search models…"
            />
          </label>
          <label className="select-field">
            <Filter size={15} aria-hidden="true" />
            <span className="sr-only">Filter model status</span>
            <select
              value={status}
              onChange={(event) => {
                setStatus(event.target.value);
                setPage(1);
              }}
            >
              <option>All</option>
              <option>Healthy</option>
              <option>Watch</option>
              <option>Critical</option>
            </select>
          </label>
          {selected.length > 0 && (
            <span className="selection-count">{selected.length} selected</span>
          )}
        </div>
      )}
      <div className="table-scroll">
        <table>
          <thead>
            <tr>
              <th className="check-cell">
                <input
                  type="checkbox"
                  aria-label="Select all visible models"
                  checked={
                    visible.length > 0 &&
                    visible.every((item) => selected.includes(item.id))
                  }
                  onChange={selectAll}
                />
              </th>
              <th
                aria-sort={
                  sortKey === 'name'
                    ? direction === 'asc'
                      ? 'ascending'
                      : 'descending'
                    : 'none'
                }
              >
                <button type="button" onClick={() => toggleSort('name')}>
                  Model {renderSortIcon('name')}
                  <span className="sr-only">
                    {sortKey === 'name'
                      ? `Sorted ${direction === 'asc' ? 'ascending' : 'descending'}`
                      : 'Sort by model'}
                  </span>
                </button>
              </th>
              <th>Status</th>
              <th
                aria-sort={
                  sortKey === 'accuracy'
                    ? direction === 'asc'
                      ? 'ascending'
                      : 'descending'
                    : 'none'
                }
              >
                <button type="button" onClick={() => toggleSort('accuracy')}>
                  Accuracy {renderSortIcon('accuracy')}
                </button>
              </th>
              <th
                aria-sort={
                  sortKey === 'requests'
                    ? direction === 'asc'
                      ? 'ascending'
                      : 'descending'
                    : 'none'
                }
              >
                <button type="button" onClick={() => toggleSort('requests')}>
                  Requests {renderSortIcon('requests')}
                </button>
              </th>
              <th
                aria-sort={
                  sortKey === 'latency'
                    ? direction === 'asc'
                      ? 'ascending'
                      : 'descending'
                    : 'none'
                }
              >
                <button type="button" onClick={() => toggleSort('latency')}>
                  P95 latency {renderSortIcon('latency')}
                </button>
              </th>
              <th>Version</th>
            </tr>
          </thead>
          <tbody>
            {visible.map((model) => (
              <tr
                key={model.id}
                onDoubleClick={() => navigate('/screen/model-details-overview')}
              >
                <td className="check-cell">
                  <input
                    type="checkbox"
                    aria-label={`Select ${model.name}`}
                    checked={selected.includes(model.id)}
                    onChange={() =>
                      setSelected((current) =>
                        current.includes(model.id)
                          ? current.filter((id) => id !== model.id)
                          : [...current, model.id],
                      )
                    }
                  />
                </td>
                <td>
                  <button
                    className="table-link"
                    type="button"
                    onClick={() => navigate('/screen/model-details-overview')}
                  >
                    <span className="model-avatar">
                      {model.name
                        .split(' ')
                        .map((part) => part[0])
                        .join('')
                        .slice(0, 2)}
                    </span>
                    <span>
                      <strong>{model.name}</strong>
                      <small>
                        {model.task} · {model.owner}
                      </small>
                    </span>
                  </button>
                </td>
                <td>
                  <span
                    className={`status-pill status-pill--${statusTone(model.status)}`}
                  >
                    <span />
                    {model.status}
                  </span>
                </td>
                <td>
                  <strong>{model.accuracy.toFixed(1)}%</strong>
                </td>
                <td>{formatCompactNumber(model.requests)}</td>
                <td>{model.latency} ms</td>
                <td>
                  <code>{model.version}</code>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {visible.length === 0 && (
        <div className="empty-table">
          <Search size={24} />
          <strong>No models match these filters</strong>
          <span>Adjust the search or status filter to see demo endpoints.</span>
          <button
            className="text-button"
            type="button"
            onClick={() => {
              setQuery('');
              setStatus('All');
            }}
          >
            Clear filters
          </button>
        </div>
      )}
      {!compact && (
        <footer className="table-pagination">
          <span>
            Showing {visible.length ? (page - 1) * pageSize + 1 : 0}–
            {Math.min(page * pageSize, filtered.length)} of {filtered.length}
          </span>
          <div>
            <button
              className="icon-button icon-button--small"
              type="button"
              disabled={page === 1}
              onClick={() => setPage((current) => current - 1)}
              aria-label="Previous page"
            >
              <ChevronLeft size={16} />
            </button>
            <span>
              Page {page} of {pages}
            </span>
            <button
              className="icon-button icon-button--small"
              type="button"
              disabled={page === pages}
              onClick={() => setPage((current) => current + 1)}
              aria-label="Next page"
            >
              <ChevronRight size={16} />
            </button>
          </div>
        </footer>
      )}
    </section>
  );
}
