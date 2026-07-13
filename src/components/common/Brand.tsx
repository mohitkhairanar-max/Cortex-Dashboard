import { Link } from 'react-router-dom';

export default function Brand({ compact = false }: { compact?: boolean }) {
  return (
    <Link className="brand" to="/" aria-label="Cortex dashboard home">
      <span className="brand__mark" aria-hidden="true">
        <i />
        <i />
        <i />
      </span>
      {!compact && (
        <span className="brand__word">
          <strong>Cortex</strong>
          <small>Intelligence Cloud</small>
        </span>
      )}
    </Link>
  );
}
