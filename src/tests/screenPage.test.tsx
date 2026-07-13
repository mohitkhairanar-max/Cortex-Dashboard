import { render, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it } from 'vitest';

import AppProviders from '../app/providers';
import { getScreenById } from '../mocks/screenInventory';
import ScreenPage from '../pages/ScreenPage';

function renderScreen(id: string) {
  const inventoryScreen = getScreenById(id);
  if (!inventoryScreen) throw new Error(`Unknown test screen: ${id}`);
  return render(
    <MemoryRouter>
      <AppProviders>
        <ScreenPage screen={inventoryScreen} />
      </AppProviders>
    </MemoryRouter>,
  );
}

describe('screen-specific product renderers', () => {
  it('renders dataset schema records with semantic columns and sort state', async () => {
    const user = userEvent.setup();
    renderScreen('dataset-schema');

    const table = screen.getByRole('table');
    expect(within(table).getAllByText('customer_id')).toHaveLength(2);
    expect(within(table).getByText('UUID - required')).toBeInTheDocument();
    expect(within(table).getByText('100% unique')).toBeInTheDocument();
    expect(
      within(table).queryByText('Customer activity stream'),
    ).not.toBeInTheDocument();

    const sortableHeader = within(table).getByRole('columnheader', {
      name: /field/i,
    });
    expect(sortableHeader).toHaveAttribute('aria-sort', 'ascending');
    await user.click(within(sortableHeader).getByRole('button'));
    expect(sortableHeader).toHaveAttribute('aria-sort', 'descending');
    expect(within(sortableHeader).getByText('Z–A')).toBeInTheDocument();
  });

  it('renders pipeline-specific rows instead of experiment records', () => {
    renderScreen('pipelines-list');

    const table = screen.getByRole('table');
    expect(within(table).getByText('Retrain Churn Sentinel')).toBeInTheDocument();
    expect(within(table).getByText('Owner and cadence')).toBeInTheDocument();
    expect(
      within(table).queryByText('Churn feature expansion'),
    ).not.toBeInTheDocument();
  });

  it('uses group-correct facts on dataset details', () => {
    renderScreen('dataset-details');

    expect(screen.getByText('Dataset ID')).toBeInTheDocument();
    expect(screen.getByText('DS-101')).toBeInTheDocument();
    expect(screen.getByText('Data Platform')).toBeInTheDocument();
    expect(screen.queryByText('v4.8.2')).not.toBeInTheDocument();
  });

  it('validates the invite-member modal before enabling submission', async () => {
    const user = userEvent.setup();
    renderScreen('team-invite-member-modal');

    const dialog = screen.getByRole('dialog');
    expect(within(dialog).getByLabelText('Role')).toBeInTheDocument();
    expect(within(dialog).getByLabelText('Team')).toBeInTheDocument();
    expect(within(dialog).getByLabelText('Invitation expiry')).toBeInTheDocument();
    const submit = within(dialog).getByRole('button', { name: 'Send invitation' });
    expect(submit).toBeDisabled();

    await user.type(
      within(dialog).getByLabelText(/work email/i),
      'reviewer@example.com',
    );
    await waitFor(() => expect(submit).toBeEnabled());
  });

  it('supports arrow-key activation across gallery tabs', async () => {
    const user = userEvent.setup();
    renderScreen('design-system-loading-gallery');

    const tabs = screen.getAllByRole('tab');
    tabs[0].focus();
    expect(tabs[0]).toHaveAttribute('aria-selected', 'true');
    expect(tabs[1]).toHaveAttribute('tabindex', '-1');

    await user.keyboard('{ArrowRight}');
    expect(tabs[1]).toHaveFocus();
    expect(tabs[1]).toHaveAttribute('aria-selected', 'true');
    expect(screen.getByRole('tabpanel')).toHaveAttribute('aria-labelledby', tabs[1].id);
  });

  it('provides feedback when copying an error reference', async () => {
    const user = userEvent.setup();
    renderScreen('pipeline-failed-run');

    await user.click(screen.getByRole('button', { name: 'Copy error reference' }));
    expect(
      await screen.findByText('Error reference copied complete'),
    ).toBeInTheDocument();
  });
});
