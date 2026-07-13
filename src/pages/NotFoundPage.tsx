import { ArrowLeft, Search } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function NotFoundPage() {
  return (
    <section className="not-found">
      <span>404</span>
      <Search size={30} />
      <h1>This screen isn’t in the workspace</h1>
      <p>
        The link may be outdated, or the demo state may have moved into the Screen
        Library.
      </p>
      <div>
        <Link className="button button--primary" to="/">
          <ArrowLeft size={16} />
          Back to overview
        </Link>
        <Link className="button button--secondary" to="/screens">
          Browse 90 screens
        </Link>
      </div>
    </section>
  );
}
