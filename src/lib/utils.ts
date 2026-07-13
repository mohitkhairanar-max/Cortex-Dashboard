export function sortRows<T>(
  rows: T[],
  key: keyof T,
  direction: 'asc' | 'desc' = 'asc',
): T[] {
  return [...rows].sort((first, second) => {
    const a = first[key];
    const b = second[key];
    if (a === b) return 0;
    const result = String(a).localeCompare(String(b), undefined, {
      numeric: true,
      sensitivity: 'base',
    });
    return direction === 'asc' ? result : -result;
  });
}

export function filterRows<T>(rows: T[], query: string, keys?: (keyof T)[]): T[] {
  const normalized = query.trim().toLowerCase();
  if (!normalized) return rows;
  return rows.filter((row) =>
    (keys
      ? keys.map((key) => row[key])
      : Object.values(row as Record<string, unknown>)
    ).some((value) => String(value).toLowerCase().includes(normalized)),
  );
}

export function toCsv<T extends Record<string, unknown>>(rows: T[]): string {
  if (rows.length === 0) return '';
  const headers = Object.keys(rows[0]);
  const escape = (value: unknown) => {
    const stringValue = String(value ?? '');
    return /[",\n]/.test(stringValue)
      ? `"${stringValue.replace(/"/g, '""')}"`
      : stringValue;
  };
  return [
    headers.join(','),
    ...rows.map((row) => headers.map((header) => escape(row[header])).join(',')),
  ].join('\n');
}

export function downloadCsv(filename: string, rows: Record<string, unknown>[]) {
  const blob = new Blob([toCsv(rows)], { type: 'text/csv;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  link.click();
  URL.revokeObjectURL(url);
}

export function formatCompactNumber(value: number) {
  return new Intl.NumberFormat('en-US', {
    notation: 'compact',
    maximumFractionDigits: 1,
  }).format(value);
}

export function statusTone(
  status: string,
): 'success' | 'warning' | 'danger' | 'info' | 'neutral' {
  const normalized = status.toLowerCase();
  if (
    ['healthy', 'ready', 'active', 'completed', 'connected', 'resolved'].some((item) =>
      normalized.includes(item),
    )
  )
    return 'success';
  if (
    ['watch', 'validating', 'scheduled', 'investigating', 'attention', 'medium'].some(
      (item) => normalized.includes(item),
    )
  )
    return 'warning';
  if (
    ['critical', 'failed', 'issues', 'high', 'open'].some((item) =>
      normalized.includes(item),
    )
  )
    return 'danger';
  if (
    ['running', 'draft', 'available', 'invited'].some((item) =>
      normalized.includes(item),
    )
  )
    return 'info';
  return 'neutral';
}
