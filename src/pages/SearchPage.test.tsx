import { screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { renderApp } from '../test/renderWithProviders.tsx';
import { countRequests } from '../test/server.ts';

describe('SearchPage', () => {
  it('shows a loader and then the results', async () => {
    renderApp('/?q=react');

    expect(screen.getByText('Loading...')).toBeInTheDocument();

    expect(await screen.findByRole('link', { name: 'react/page-1' })).toBeInTheDocument();

    expect(screen.queryByText('Loading...')).not.toBeInTheDocument();
  });

  it('serves a visited page from the cache', async () => {
    const user = userEvent.setup();
    const requests = countRequests();

    renderApp('/?q=react');
    await screen.findByRole('link', { name: 'react/page-1' });

    await user.click(screen.getByRole('button', { name: 'Next' }));
    await screen.findByRole('link', { name: 'react/page-2' });

    await user.click(screen.getByRole('button', { name: 'Previous' }));
    await screen.findByRole('link', { name: 'react/page-1' });

    expect(requests).toHaveLength(2);
  });

  it('sends a new request on refresh', async () => {
    const user = userEvent.setup();
    const requests = countRequests();

    renderApp('/?q=react');
    await screen.findByRole('link', { name: 'react/page-1' });

    await user.click(screen.getByRole('button', { name: 'Refresh' }));
    await waitFor(() => expect(requests).toHaveLength(2));
  });

  it('does not send a request for an empty query', () => {
    const requests = countRequests();
    renderApp('/');

    expect(screen.getByText('Enter a repository name to start')).toBeInTheDocument();

    expect(requests).toHaveLength(0);
  });

  it('starts a new search from the first page', async () => {
    const user = userEvent.setup();
    renderApp('/?q=react&page=2');

    await screen.findByRole('link', { name: 'react/page-2' });

    const input = screen.getByRole('searchbox');
    await user.clear(input);
    await user.type(input, 'vue{Enter}');

    expect(await screen.findByRole('link', { name: 'vue/page-1' })).toBeInTheDocument();
  });
});
