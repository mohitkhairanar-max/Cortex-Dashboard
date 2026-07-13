import { FlaskConical } from 'lucide-react';

export default function DemoBadge({ compact = false }: { compact?: boolean }) {
  return (
    <span
      className="demo-badge"
      title="This experience uses synthetic demonstration data"
    >
      <FlaskConical aria-hidden="true" size={13} />
      {!compact && 'Demo data'}
    </span>
  );
}
