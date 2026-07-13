import { render, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { axe } from 'vitest-axe';
import { beforeEach, describe, expect, it } from 'vitest';

import App from '../app/App';
import AppProviders from '../app/providers';
import ModelTable from '../components/data-display/ModelTable';

const renderApp = () => render(<App />);

describe('Cortex Dashboard application', () => {
  beforeEach(() => {
    window.localStorage.clear();
    window.location.hash = '#/';
    document.documentElement.removeAttribute('data-theme');
  });

  it('renders the application shell, primary navigation, and demo-data context', async () => {
    renderApp();

    expect(await screen.findByRole('main')).toBeInTheDocument();
    expect(
      screen.getByRole('navigation', { name: /primary navigation/i }),
    ).toBeInTheDocument();
    expect(screen.getAllByText(/demo data/i).length).toBeGreaterThan(0);
  });

  it('collapses and expands the desktop sidebar', async () => {
    const user = userEvent.setup();
    renderApp();

    await user.click(await screen.findByRole('button', { name: /collapse sidebar/i }));
    expect(screen.getByRole('button', { name: /expand sidebar/i })).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /expand sidebar/i }));
    expect(
      screen.getByRole('button', { name: /collapse sidebar/i }),
    ).toBeInTheDocument();
  });

  it('traps focus in the responsive navigation drawer and restores it on Escape', async () => {
    const user = userEvent.setup();
    renderApp();

    await screen.findByRole('main');
    const openButton = screen.getByLabelText(/open navigation/i);
    await user.click(openButton);

    const drawer = screen.getByRole('dialog', { name: /mobile navigation/i });
    expect(drawer).toHaveAttribute('aria-modal', 'true');
    await waitFor(() =>
      expect(
        within(drawer).getByRole('link', { name: /cortex dashboard home/i }),
      ).toHaveFocus(),
    );

    await user.keyboard('{Shift>}{Tab}{/Shift}');
    expect(within(drawer).getByRole('link', { name: /^help$/i })).toHaveFocus();

    await user.keyboard('{Escape}');
    await waitFor(() => {
      expect(
        screen.queryByRole('dialog', { name: /mobile navigation/i }),
      ).not.toBeInTheDocument();
      expect(openButton).toHaveFocus();
    });
  });

  it('switches between light and dark themes', async () => {
    const user = userEvent.setup();
    renderApp();

    const lightThemeButton = await screen.findByRole('button', {
      name: /switch to light theme/i,
    });
    expect(document.documentElement).toHaveAttribute('data-theme', 'dark');

    await user.click(lightThemeButton);
    expect(document.documentElement).toHaveAttribute('data-theme', 'light');
    expect(
      screen.getByRole('button', { name: /switch to dark theme/i }),
    ).toBeInTheDocument();
  });

  it('updates the dashboard date filter and announces the change', async () => {
    const user = userEvent.setup();
    renderApp();

    await user.selectOptions(
      await screen.findByRole('combobox', { name: /dashboard date range/i }),
      'Last 7 days',
    );

    expect(await screen.findByRole('status')).toHaveTextContent(/date range updated/i);
    expect(screen.getByRole('status')).toHaveTextContent(/last 7 days/i);
    expect(
      screen.getByRole('img', { name: /requests trend for last 7 days/i }),
    ).toHaveAccessibleName(/using 7 synthetic daily samples/i);
  });

  it('supports arrow, Home, and End navigation in performance tabs', async () => {
    const user = userEvent.setup();
    renderApp();

    const tablist = await screen.findByRole('tablist', {
      name: /performance metric/i,
    });
    const requests = within(tablist).getByRole('tab', { name: 'Requests' });
    const accuracy = within(tablist).getByRole('tab', { name: 'Accuracy' });
    const latency = within(tablist).getByRole('tab', { name: /p95 latency/i });

    expect(requests).toHaveAttribute('tabindex', '0');
    expect(accuracy).toHaveAttribute('tabindex', '-1');
    requests.focus();
    await user.keyboard('{ArrowRight}');
    expect(accuracy).toHaveFocus();
    expect(accuracy).toHaveAttribute('aria-selected', 'true');
    expect(screen.getByRole('tabpanel', { name: 'Accuracy' })).toBeInTheDocument();

    await user.keyboard('{End}');
    expect(latency).toHaveFocus();
    await user.keyboard('{Home}');
    expect(requests).toHaveFocus();
  });

  it('implements roving keyboard navigation for design-system tabs', async () => {
    const user = userEvent.setup();
    window.location.hash = '#/design-system';
    renderApp();

    await screen.findByRole('heading', { name: /cortex design system/i });
    const tablist = screen.getByRole('tablist', {
      name: /design system guidance/i,
    });
    const components = within(tablist).getByRole('tab', { name: 'Components' });
    const accessibility = within(tablist).getByRole('tab', {
      name: 'Accessibility',
    });

    components.focus();
    await user.keyboard('{ArrowLeft}');
    expect(accessibility).toHaveFocus();
    expect(accessibility).toHaveAttribute('aria-selected', 'true');
    expect(screen.getByRole('tabpanel', { name: 'Accessibility' })).toBeInTheDocument();

    await user.keyboard('{Home}');
    expect(components).toHaveFocus();
  });

  it('opens, searches, and dismisses the command palette with the keyboard', async () => {
    const user = userEvent.setup();
    renderApp();

    await user.click(
      await screen.findByRole('button', { name: /open command palette/i }),
    );

    const dialog = screen.getByRole('dialog', { name: /command palette/i });
    expect(dialog).toBeInTheDocument();
    await user.type(
      screen.getByRole('searchbox', { name: /search commands/i }),
      'models',
    );
    expect(screen.getByText(/model registry/i)).toBeInTheDocument();

    await user.keyboard('{Escape}');
    await waitFor(() => {
      expect(
        screen.queryByRole('dialog', { name: /command palette/i }),
      ).not.toBeInTheDocument();
    });
  });

  it('filters the screen library and exposes a matching destination', async () => {
    const user = userEvent.setup();
    renderApp();

    await user.click(await screen.findByRole('link', { name: /^screen library$/i }));
    expect(
      await screen.findByRole('heading', { name: /screen library/i }),
    ).toBeInTheDocument();

    await user.type(
      screen.getByRole('searchbox', { name: /search screens/i }),
      'Bias and fairness',
    );
    expect(await screen.findByText(/bias and fairness report/i)).toBeInTheDocument();
  });

  it('navigates to a representative product page', async () => {
    const user = userEvent.setup();
    renderApp();

    await user.click(await screen.findByRole('link', { name: /^models$/i }));
    expect(
      await screen.findByRole('heading', { name: /model registry/i }),
    ).toBeInTheDocument();
    expect(window.location.hash).toMatch(/models/);

    await user.click(screen.getByRole('button', { name: /^error$/i }));
    expect(screen.getByRole('alert')).toHaveTextContent(
      /could not load model registry/i,
    );
    await user.click(screen.getByRole('button', { name: /try again/i }));
    expect(screen.queryByRole('alert')).not.toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /^empty$/i }));
    expect(
      screen.getByRole('heading', { name: /no model registry data yet/i }),
    ).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: /restore demo data/i }));
    expect(screen.getByRole('table')).toBeInTheDocument();
  });

  it('opens and dismisses the report dialog with Escape', async () => {
    const user = userEvent.setup();
    renderApp();

    await user.click(await screen.findByRole('button', { name: /^generate report$/i }));
    expect(
      screen.getByRole('dialog', { name: /generate executive report/i }),
    ).toBeInTheDocument();

    await user.keyboard('{Escape}');
    await waitFor(() => {
      expect(
        screen.queryByRole('dialog', { name: /generate executive report/i }),
      ).not.toBeInTheDocument();
    });
  });

  it('announces accessible validation errors on a representative form', async () => {
    const user = userEvent.setup();
    window.location.hash = '#/auth/sign-in';
    renderApp();

    await user.click(await screen.findByRole('button', { name: /^sign in$/i }));

    await waitFor(() => {
      expect(screen.getByRole('textbox', { name: /work email/i })).toHaveAttribute(
        'aria-invalid',
        'true',
      );
    });
    expect(screen.getAllByRole('alert')).toHaveLength(2);
  });

  it('has no obvious automated accessibility violations on the overview', async () => {
    const { container } = renderApp();
    await screen.findByRole('main');

    const results = await axe(container);
    expect(
      results.violations,
      results.violations
        .map(
          (violation) =>
            `${violation.id}: ${violation.help}\n${violation.nodes
              .map((node) => `${node.target.join(' ')}: ${node.failureSummary}`)
              .join('\n')}`,
        )
        .join('\n'),
    ).toHaveLength(0);
  });
});

describe('model table interactions', () => {
  const renderTable = () =>
    render(
      <MemoryRouter>
        <AppProviders>
          <ModelTable />
        </AppProviders>
      </MemoryRouter>,
    );

  it('sorts model rows by the selected column', async () => {
    const user = userEvent.setup();
    renderTable();

    const table = screen.getByRole('table');
    expect(
      within(within(table).getAllByRole('row')[1]).getByText('Fraud Beacon'),
    ).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /accuracy/i }));
    expect(
      within(within(table).getAllByRole('row')[1]).getByText('Support Copilot'),
    ).toBeInTheDocument();
  });

  it('filters, selects, and clears an empty model result', async () => {
    const user = userEvent.setup();
    renderTable();

    const searchInput = screen.getByRole('textbox', { name: /search models/i });
    await user.type(searchInput, 'Demand Atlas');
    expect(screen.getByText('Demand Atlas')).toBeInTheDocument();
    expect(screen.queryByText('Churn Sentinel')).not.toBeInTheDocument();

    await user.click(screen.getByRole('checkbox', { name: /select demand atlas/i }));
    expect(screen.getByText(/1 selected/i)).toBeInTheDocument();

    await user.clear(searchInput);
    await user.type(searchInput, 'no matching demo model');
    expect(screen.getByText(/no models match these filters/i)).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /clear filters/i }));
    expect(screen.getByText('Churn Sentinel')).toBeInTheDocument();
  });
});
