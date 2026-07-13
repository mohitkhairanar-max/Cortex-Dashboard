import type { ReactNode } from 'react';
import { ChevronRight, Star } from 'lucide-react';
import { useLocation } from 'react-router-dom';
import DemoBadge from './DemoBadge';

interface PageHeaderProps {
  eyebrow?: string;
  title: string;
  description: string;
  actions?: ReactNode;
  favourite?: boolean;
  onFavourite?: () => void;
}

export default function PageHeader({
  eyebrow,
  title,
  description,
  actions,
  favourite,
  onFavourite,
}: PageHeaderProps) {
  const location = useLocation();
  return (
    <header className="page-header">
      <div className="page-header__content">
        <nav className="breadcrumbs" aria-label="Breadcrumb">
          <span>Workspace</span>
          <ChevronRight size={14} aria-hidden="true" />
          <span aria-current="page">
            {eyebrow || location.pathname.split('/')[1] || 'Overview'}
          </span>
        </nav>
        <div className="page-header__title-row">
          <div>
            <div className="eyebrow-row">
              {eyebrow && <span className="eyebrow">{eyebrow}</span>}
              <DemoBadge />
            </div>
            <h1>{title}</h1>
            <p>{description}</p>
          </div>
          <div className="page-header__actions">
            {onFavourite && (
              <button
                className={`icon-button ${favourite ? 'is-active' : ''}`}
                type="button"
                aria-label={favourite ? 'Remove from favourites' : 'Add to favourites'}
                aria-pressed={favourite}
                onClick={onFavourite}
              >
                <Star size={18} fill={favourite ? 'currentColor' : 'none'} />
              </button>
            )}
            {actions}
          </div>
        </div>
      </div>
    </header>
  );
}
