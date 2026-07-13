import { lazy, Suspense, type ReactNode } from 'react';
import { Route, Routes, useLocation, useParams } from 'react-router-dom';
import AppShell from '../components/layout/AppShell';
import OverviewPage from '../pages/OverviewPage';
import {
  getScreenById,
  screenInventory,
  type ScreenInventoryItem,
} from '../mocks/screenInventory';

const ScreenLibraryPage = lazy(() => import('../pages/ScreenLibraryPage'));
const DesignSystemPage = lazy(() => import('../pages/DesignSystemPage'));
const ScreenPage = lazy(() => import('../pages/ScreenPage'));
const NotFoundPage = lazy(() => import('../pages/NotFoundPage'));

function LoadingPage() {
  return (
    <div className="route-loading" role="status" aria-live="polite">
      <span className="spinner" />
      <strong>Loading Cortex screen</strong>
      <small>Preparing synthetic workspace data…</small>
    </div>
  );
}

function WithShell({ children }: { children: ReactNode }) {
  return (
    <AppShell>
      <Suspense fallback={<LoadingPage />}>{children}</Suspense>
    </AppShell>
  );
}

function ResolvedScreen({ screen }: { screen: ScreenInventoryItem }) {
  const page = (
    <Suspense fallback={<LoadingPage />}>
      <ScreenPage screen={screen} />
    </Suspense>
  );
  return screen.group === 'Authentication & onboarding' ? (
    page
  ) : (
    <AppShell>{page}</AppShell>
  );
}

function AliasScreenRoute() {
  const { id = '' } = useParams();
  const screen = getScreenById(id);
  if (!screen)
    return (
      <WithShell>
        <NotFoundPage />
      </WithShell>
    );
  if (screen.id === 'design-system')
    return (
      <WithShell>
        <DesignSystemPage />
      </WithShell>
    );
  return <ResolvedScreen screen={screen} />;
}

function CanonicalScreenRoute() {
  const location = useLocation();
  const fullRoute = `${location.pathname}${location.search}`;
  const screen =
    screenInventory.find((item) => item.route === fullRoute) ??
    screenInventory.find((item) => item.route.split('?')[0] === location.pathname);
  if (!screen)
    return (
      <WithShell>
        <NotFoundPage />
      </WithShell>
    );
  if (screen.id === 'executive-overview')
    return (
      <WithShell>
        <OverviewPage />
      </WithShell>
    );
  if (screen.id === 'design-system')
    return (
      <WithShell>
        <DesignSystemPage />
      </WithShell>
    );
  return <ResolvedScreen screen={screen} />;
}

export default function AppRoutes() {
  return (
    <Routes>
      <Route
        path="/"
        element={
          <AppShell>
            <OverviewPage />
          </AppShell>
        }
      />
      <Route
        path="/screens"
        element={
          <WithShell>
            <ScreenLibraryPage />
          </WithShell>
        }
      />
      <Route
        path="/design-system"
        element={
          <WithShell>
            <DesignSystemPage />
          </WithShell>
        }
      />
      <Route path="/screen/:id" element={<AliasScreenRoute />} />
      <Route path="*" element={<CanonicalScreenRoute />} />
    </Routes>
  );
}
